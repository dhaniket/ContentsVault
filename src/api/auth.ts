import {
  createHash,
  randomBytes,
  randomUUID,
  scrypt as derive,
  timingSafeEqual,
} from "node:crypto";
import { promisify } from "node:util";
import type { IncomingMessage, ServerResponse } from "node:http";
import type { storage } from "../store.ts";
import { fail } from "./http.ts";
const scrypt = promisify(derive),
  HOUR = 3600000;
const hash = (value: string) =>
  createHash("sha256").update(value).digest("hex");
export class Auth {
  private db: Awaited<ReturnType<typeof storage>>;
  private cloud: boolean;
  constructor(db: Awaited<ReturnType<typeof storage>>, cloud: boolean) {
    this.db = db;
    this.cloud = cloud;
  }
  private token(req: IncomingMessage) {
    return (
      (req.headers.cookie || "").match(
        /(?:^|;\s*)cv_session=([a-f0-9]{64})(?:;|$)/,
      )?.[1] || ""
    );
  }
  private cookie(res: ServerResponse, value: string, age: number) {
    res.setHeader(
      "Set-Cookie",
      "cv_session=" +
        value +
        "; HttpOnly; SameSite=Strict; Path=/; Max-Age=" +
        age +
        (this.cloud ? "; Secure" : ""),
    );
  }
  async owner(req: IncomingMessage) {
    const token = this.token(req);
    if (!token) return "";
    const s = await this.db.session(hash(token));
    return s && s.expires > Date.now() ? s.owner : "";
  }
  async issue(res: ServerResponse, owner: string) {
    const token = randomBytes(32).toString("hex");
    await this.db.addSession({
      id: hash(token),
      owner,
      expires: Date.now() + 12 * HOUR,
    });
    this.cookie(res, token, 43200);
  }
  async logout(req: IncomingMessage, res: ServerResponse) {
    const token = this.token(req);
    if (token) await this.db.dropSession(hash(token));
    this.cookie(res, "", 0);
  }
  async account(action: string, a: any, res: ServerResponse) {
    const email = String(a?.email || "")
        .trim()
        .toLowerCase(),
      pass = a?.password;
    if (
      email.length > 254 ||
      !/^\S+@\S+\.\S+$/.test(email) ||
      typeof pass !== "string" ||
      pass.length < 10 ||
      pass.length > 256
    )
      fail(400, "Enter an email and a password of 10–256 characters.");
    const existing = await this.db.user(email),
      salt = existing?.salt ?? randomBytes(16).toString("hex");
    const key = (await scrypt(pass, salt, 64)) as Buffer;
    if (action === "register") {
      const id = randomUUID();
      if (
        existing ||
        !(await this.db.addUser({
          id,
          email,
          salt,
          digest: key.toString("hex"),
        }))
      )
        fail(409, "Unable to create this account. Try signing in.");
      await this.issue(res, id);
    } else {
      if (
        !existing ||
        !timingSafeEqual(key, Buffer.from(existing.digest, "hex"))
      )
        fail(401, "Email or password did not match.");
      await this.issue(res, existing.id);
    }
  }
  async recoveryCode(owner: string) {
    const code = randomBytes(24).toString("hex");
    if (!(await this.db.setRecovery(owner, hash(code))))
      fail(400, "Recovery codes are only available for registered accounts.");
    return code;
  }
  async recover(a: any) {
    const email = String(a?.email || "")
        .trim()
        .toLowerCase(),
      code = String(a?.code || ""),
      pass = a?.password;
    if (
      email.length > 254 ||
      !/^[a-f0-9]{48}$/.test(code) ||
      typeof pass !== "string" ||
      pass.length < 10 ||
      pass.length > 256
    )
      fail(
        400,
        "Enter your email, recovery code and a new password of 10–256 characters.",
      );
    const salt = randomBytes(16).toString("hex"),
      key = (await scrypt(pass, salt, 64)) as Buffer;
    if (!(await this.db.recover(email, hash(code), salt, key.toString("hex"))))
      fail(400, "Recovery credentials did not match.");
  }
}
export class RateLimit {
  private attempts = new Map<string, { count: number; until: number }>();
  constructor() {
    setInterval(() => {
      for (const [k, s] of this.attempts)
        if (s.until < Date.now()) this.attempts.delete(k);
    }, 60000).unref();
  }
  check(key: string, max: number) {
    const prev = this.attempts.get(key);
    if (!prev || prev.until < Date.now()) {
      if (this.attempts.size >= 10000) fail(429, "Too many requests.");
      this.attempts.set(key, { count: 1, until: Date.now() + 600000 });
      return;
    }
    if (++prev.count > max) fail(429, "Too many requests. Try again later.");
  }
}

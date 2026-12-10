import { randomUUID } from "node:crypto";
import { fail } from "./http.ts";
import type { Receipt } from "../domain.ts";
type Job = {
  id: string;
  owner: string;
  state: "queued" | "processing" | "ready" | "failed";
  created: number;
  result?: Receipt;
  error?: string;
};
// Bounded single-process queue. Jobs are deliberately not advertised as durable.
export class UploadJobs {
  private jobs = new Map<string, Job>();
  private pending: (() => Promise<void>)[] = [];
  private active = 0;
  constructor() {
    setInterval(() => {
      for (const [id, j] of this.jobs)
        if (
          (j.state === "ready" || j.state === "failed") &&
          Date.now() - j.created > 3600000
        )
          this.jobs.delete(id);
    }, 60000).unref();
  }
  add(owner: string, work: () => Promise<Receipt>) {
    const open = [...this.jobs.values()].filter(
      (j) => j.state === "queued" || j.state === "processing",
    );
    if (
      open.length >= 12 ||
      open.filter((j) => j.owner === owner).length >= 3 ||
      this.jobs.size >= 500
    )
      fail(429, "Upload queue is busy. Try again shortly.");
    const job: Job = {
      id: randomUUID(),
      owner,
      state: "queued",
      created: Date.now(),
    };
    this.jobs.set(job.id, job);
    this.pending.push(async () => {
      job.state = "processing";
      try {
        job.result = await work();
        job.state = "ready";
      } catch (e) {
        job.error =
          e instanceof Error && "status" in e
            ? e.message
            : "Upload could not finish. Check your archive before retrying.";
        job.state = "failed";
      }
    });
    this.pump();
    return job.id;
  }
  get(owner: string, id: string) {
    const job = this.jobs.get(id);
    if (!job || job.owner !== owner) fail(404, "Upload job unavailable.");
    return job;
  }
  private pump() {
    while (this.active < 2 && this.pending.length) {
      const run = this.pending.shift()!;
      this.active++;
      void run().finally(() => {
        this.active--;
        this.pump();
      });
    }
  }
}

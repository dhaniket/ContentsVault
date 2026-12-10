import { build } from "esbuild";
import { mkdir, readFile, writeFile, copyFile } from "node:fs/promises";
import { resolve, dirname } from "node:path";
const root = process.cwd();
const out = resolve(root, "docs");
await mkdir(resolve(out, "examples"), { recursive: true });
// Redirect API imports only in the static bundle; production files are unchanged.
await build({
  entryPoints: ["web/demo/main.tsx"],
  outfile: "docs/app.js",
  bundle: true,
  minify: true,
  jsx: "automatic",
  target: "es2022",
  legalComments: "inline",
  define: { "process.env.NODE_ENV": '"production"' },
  plugins: [
    {
      name: "static-demo",
      setup(b) {
        b.onResolve({ filter: /^\.\.?\/api(?:\.ts)?$/ }, (args) => {
          if (
            !args.importer.includes(resolve(root, "web/demo")) &&
            args.importer.startsWith(resolve(root, "web"))
          )
            return { path: resolve(root, "web/demo/api.ts") };
        });
        b.onLoad({ filter: /library\.tsx$/ }, async (args) => {
          let contents = await readFile(args.path, "utf8");
          const before =
            "'/api/documents/'+item.receipt+'/original'+(item.page?'#page='+item.page:'')";
          if (!contents.includes(before))
            throw Error(
              "Library original link changed; review the demo adapter.",
            );
          contents = contents
            .replace(
              "{request,go,money,errorText}",
              "{request,go,money,errorText,original}",
            )
            .replace(before, "original(item.receipt,item.page)");
          return { contents, loader: "tsx", resolveDir: dirname(args.path) };
        });
      },
    },
  ],
});
const html = await readFile("public/index.html", "utf8");
await writeFile(
  resolve(out, "index.html"),
  html
    .replace('href="/styles.css"', 'href="./styles.css"')
    .replace('src="/app.js"', 'src="./app.js"')
    .replace(
      "ContentsVault · Purchase vault",
      "ContentsVault · Interactive sample vault",
    ),
);
const css = await readFile("public/styles.css", "utf8");
await writeFile(
  resolve(out, "styles.css"),
  css +
    "\n.demo-notice{padding:12px 16px;margin:0 0 18px;border:1px solid #b9c9e4;border-radius:10px;background:#edf3ff;color:#203b66;font-size:13px;line-height:1.6}.demo-sample{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:16px 0;border-bottom:1px solid #d9e1ec}.demo-sample:last-child{border:0}.demo-sample p{margin:4px 0 0}@media(max-width:540px){.demo-sample{align-items:flex-start;flex-direction:column}}\n",
);
for (const k of ["desk", "camera", "audio"])
  await copyFile(
    "examples/" + k + ".pdf",
    resolve(out, "examples", k + ".pdf"),
  );
await copyFile("public/third-party.txt", resolve(out, "third-party.txt"));
await writeFile(resolve(out, ".nojekyll"), "");
console.log("Static sample vault built in docs/");

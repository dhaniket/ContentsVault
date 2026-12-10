import { build } from "esbuild";
await build({
  entryPoints: ["web/main.tsx"],
  outfile: "public/app.js",
  bundle: true,
  minify: true,
  jsx: "automatic",
  target: "es2022",
  legalComments: "inline",
  define: { "process.env.NODE_ENV": '"production"' },
});

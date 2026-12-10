import * as esbuild from "esbuild";
import { cpSync, mkdirSync } from "fs";
import { sourceMapsEnabled } from "process";

const isWatch = process.argv.includes("--watch");

const options = {
  entryPoints: [
    "src/index/index.js",
    "src/movie/movie.js",
    "src/search/search.js",
  ],
  outdir: "dist/js",
  bundle: true,
  format: "esm",
  target: ["es2020"],
  sourcemap: !isWatch,
  minify: !isWatch,
};

function copyStatic() {
  mkdirSync("dist/css", { recursive: true });

  cpSync("src/index/index.html", "dist/index.html");
  cpSync("src/movie/movie.html", "dist/movie.html");
  cpSync("src/search/search.html", "dist/search.html");

  cpSync("src/index/index.css", "dist/css/index.css");
  cpSync("src/movie/movie.css", "dist/css/movie.css");
  cpSync("src/search/search.css", "dist/css/search.css");

  cpSync("src/base.css", "dist/css/base.css");
  cpSync("src/assets", "dist/assets", { recursive: true });

  console.log("HTML, CSS et assets copiés dans dist/");
}

if (isWatch) {
  copyStatic();
  const contexte = await esbuild.context(options);
  await contexte.watch();
  console.log("Le mode Watch est actif");
} else {
  await esbuild.build(options);
  copyStatic();
  console.log("Build fini => dist/");
}

import { rolldown } from "rolldown";
import { mkdir, rm, writeFile } from "fs/promises";
import { join } from "path";
import { esmExternalRequirePlugin } from "rolldown/experimental";

const libs = [
  "react",
  "react/compiler-runtime",
  "react/jsx-runtime",
  "react-dom",
  "react-dom/client",
  "react-router",
];

const sanitize = (str: string) => {
  return str.replaceAll("/", "__").replaceAll("-", "_");
};

// Clean

await rm("./externals", { force: true, recursive: true });
await mkdir("./externals", { recursive: true });
await rm("./public/externals", { force: true, recursive: true });
await mkdir("./public/externals", { recursive: true });

// Create entrypoints that export all named functions
for (const lib of libs) {
  const mod = await import(lib);
  const keys = Object.keys(mod).filter((key) => key !== "module.exports");
  await writeFile(
    join(`./externals/${sanitize(lib)}.ts`),
    `export { ${keys.join(",")} } from "${lib}";`,
  );
  const bundle = await rolldown({
    plugins: [
      esmExternalRequirePlugin({
        external: libs.filter((name) => name !== lib),
      }),
    ],
    input: {
      entry: `externals/${sanitize(lib)}.ts`,
    },
    platform: "browser",
    define: {
      "process.env.NODE_ENV": '"production"',
    },
  });

  await bundle.write({
    dir: "./public/externals",

    format: "esm",
    exports: "named",
    entryFileNames: `${sanitize(lib)}-[hash].js`,
  });
}

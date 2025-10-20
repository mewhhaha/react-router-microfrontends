import { readdir, readFile, writeFile } from "fs/promises";

const externals = await readdir("./public/externals");

const importMap: Record<string, string> = {};

for (const file of externals) {
  const lib = file.split("-")[0].replaceAll("__", "/").replaceAll("_", "-");
  importMap[lib] = `/externals/${file}`;
}

const json = JSON.stringify(
  {
    imports: importMap,
  },
  null,
  2,
);

const element = `<script type="importmap">\n${json}\n</script>`;

const index = await readFile("./dist/index.html", "utf8");

const updated = index.replace("<head>", `<head>\n${element}`);

await writeFile("./dist/index.html", updated);

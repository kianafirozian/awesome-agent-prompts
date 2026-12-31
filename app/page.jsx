import { readFileSync } from "node:fs";
import Library from "./library";

import { join } from "node:path";

function readCollection(folder) {
  const index = readFileSync(join(folder, "README.md"), "utf8");
  return [...index.matchAll(/\]\(([^)]+\.txt)\)/g)].map(([, file]) =>
    join(folder, file),
  );
}

const authors = {
  Theo: ["Theo", "@theo", "#c8b7ff", 0],
  Lauren: ["Lauren", "@poteto", "#ffba94", 1],
  Marko: ["Marko Marinovic", "@markomarinovic", "#9ae1cb", 2],
  Standalone: ["Uncredited", "", "#dedee5", 3],
};

export default function Page() {
  const prompts = [];
  let topic;
  for (const line of readFileSync("README.md", "utf8").split("\n")) {
    if (line.startsWith("### ")) topic = line.slice(4);
    const match = line.match(/^- \[(.+?)\]\((.+?\.txt)\) · (\w+)/);
    if (!match) continue;
    const [, title, url, key] = match;
    const [author, handle, color, face] = authors[key];
    const text = readFileSync(decodeURIComponent(url), "utf8").trimEnd();
    prompts.push({
      title,
      url,
      topic,
      author,
      handle,
      color,
      face,
      text,
      adapted: key === "Marko",
    });
  }
  const collections = {
    "My favourite prompts": readCollection("favourite-prompts"),
    "Avoid scope creep": readCollection("scope-control"),
  };
  return <Library prompts={prompts} collections={collections} />;
}

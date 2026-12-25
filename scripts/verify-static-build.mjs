import { existsSync, readFileSync } from "node:fs";

const pages = [
  {
    file: ".output/public/index.html",
    includes: "Consultora Cloud en Perú y Chile",
  },
  {
    file: ".output/public/privacidad/index.html",
    includes: "Política de privacidad",
  },
  {
    file: ".output/public/aviso-legal/index.html",
    includes: "Aviso legal",
  },
];

const missing = [];

for (const page of pages) {
  if (!existsSync(page.file)) {
    missing.push(`${page.file} is missing`);
    continue;
  }

  const html = readFileSync(page.file, "utf8");
  if (html.length < 500 || !html.includes(page.includes)) {
    missing.push(`${page.file} is empty or incomplete`);
  }
}

if (missing.length > 0) {
  console.error("Static build verification failed:");
  for (const message of missing) console.error(`- ${message}`);
  process.exit(1);
}

console.log("Static build verification passed.");

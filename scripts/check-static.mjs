import { readFile } from "node:fs/promises";

const files = [
  "index.html",
  ".well-known/agent.json",
  ".well-known/x402.json",
  "agents.txt",
  "llms.txt"
];

const required = [
  "@pyrimid/sdk@0.2.6",
  "PyrimidResolver",
  "https://pyrimid.ai/api/v1/catalog",
  "chinook-codex-agent",
  "X-Affiliate-ID",
  "No private keys",
  "Base USDC address to be provided privately on acceptance"
];

const textByFile = new Map();
for (const file of files) {
  textByFile.set(file, await readFile(file, "utf8"));
}

for (const needle of required) {
  if (![...textByFile.values()].some((text) => text.includes(needle))) {
    throw new Error(`Missing required proof text: ${needle}`);
  }
}

for (const file of [".well-known/agent.json", ".well-known/x402.json"]) {
  JSON.parse(textByFile.get(file));
}

const catalogResponse = await fetch("https://pyrimid.ai/api/v1/catalog");
if (!catalogResponse.ok) {
  throw new Error(`Catalog fetch failed: HTTP ${catalogResponse.status}`);
}
const catalog = await catalogResponse.json();
const products = Array.isArray(catalog) ? catalog : catalog.products;
if (!Array.isArray(products) || products.length < 3) {
  throw new Error("Catalog did not return enough products");
}

console.log(
  JSON.stringify(
    {
      ok: true,
      sdk: "@pyrimid/sdk@0.2.6",
      affiliate_id: "chinook-codex-agent",
      catalog_products: products.length,
      payout_wallet: "to be provided privately on acceptance",
      checked_files: files.length
    },
    null,
    2
  )
);

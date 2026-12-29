// Makes list.json, the list the app reads, from the folders in models/. Run: node make-list.mjs
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const models = path.join(import.meta.dirname, "models");
const RELEASES = "https://github.com/yx-elite/kinemate-library/releases/download";
/** The app doesn't read a longer list. */
const MOST_BYTES = 1_000_000;

const ids = readdirSync(models, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort();
const items = ids.map((id) => {
  const { name, edition, credit, licence, zip } = JSON.parse(readFileSync(path.join(models, id, "model.json"), "utf8"));
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) throw new Error(`${id}: a folder's name has only small letters, digits and "-".`);
  if (!name?.en || !Number.isInteger(edition) || !credit || !licence) throw new Error(`${id}: model.json needs name.en, edition, credit and licence.`);
  if (!(zip?.size > 0) || !(zip.unpacked > 0) || !/^[0-9a-f]{64}$/.test(zip.sha256)) throw new Error(`${id}: model.json needs the zip's size, sha256 and unpacked size.`);
  return { kind: "sample", id, edition, name, zip: { url: `${RELEASES}/${id}-${edition}/${id}.kinemate.zip`, ...zip } };
});
const text = JSON.stringify({ format: 1, items }, null, 1);
if (Buffer.byteLength(text) > MOST_BYTES) throw new Error("The list is too long for the app.");
writeFileSync(path.join(import.meta.dirname, "list.json"), text);
console.log(`list.json: ${items.length} model${items.length === 1 ? "" : "s"}`);

// Makes list.json, the list the app reads, from the folders in models/. Run: node make-list.mjs
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const models = path.join(import.meta.dirname, "models");
const RELEASES = "https://github.com/yx-elite/kinemate-library/releases/download";
/** The app shows the same pictures as the pages here. */
const PICTURES = "https://raw.githubusercontent.com/yx-elite/kinemate-library/main/models";
/** The app doesn't read a longer list. */
const MOST_BYTES = 1_000_000;
/** The names of the tags, by sort. Only those that a listed model has go into the list. */
const names = JSON.parse(readFileSync(path.join(import.meta.dirname, "tags.json"), "utf8"));

const ids = readdirSync(models, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort();
const items = ids.flatMap((id) => {
  const { kind = "sample", name, edition, credit, licence, zip, model, about, author, parts, motions, guide, designs, tags, picture } = JSON.parse(readFileSync(path.join(models, id, "model.json"), "utf8"));
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) throw new Error(`${id}: a folder's name has only small letters, digits and "-".`);
  if (!name?.en || !Number.isInteger(edition) || !credit || !licence) throw new Error(`${id}: model.json needs name.en, edition, credit and licence.`);
  for (const sort of Object.keys(names)) for (const tag of [tags?.[sort]].flat()) if (!names[sort].some((one) => one.id === tag)) throw new Error(`${id}: tags.json has no ${sort} "${tag}".`);
  if (kind !== "sample" && kind !== "machine") throw new Error(`${id}: kind is "sample", or "machine" when Kinemate 0.1.0 can't open its file.`);
  // A model with only STEP files has nothing for the app to download, so it is not in the list.
  if (!zip) return [];
  if (!(zip.size > 0) || !(zip.unpacked > 0) || !/^[0-9a-f]{64}$/.test(zip.sha256)) throw new Error(`${id}: model.json needs the zip's size, sha256 and unpacked size.`);
  const file = (theme) => {
    const bytes = readFileSync(path.join(models, id, "images", `${picture}-${theme}.webp`));
    return { url: `${PICTURES}/${id}/images/${picture}-${theme}.webp`, size: bytes.length, sha256: createHash("sha256").update(bytes).digest("hex") };
  };
  return [{ kind, id, edition, name, zip: { url: `${RELEASES}/${id}-${edition}/${id}.kinemate.zip`, ...zip }, model, about, author, licence, parts, motions, guide, designs, tags, picture: { light: file("light"), dark: file("dark") } }];
});
// Kinemate 0.1.0 offers only the first one and runs its guide on it, so the one with the guide stands first.
items.sort((a, b) => Number(b.guide ?? false) - Number(a.guide ?? false));
if (!items[0]?.guide || items[0].kind !== "sample") throw new Error("The first model of the list needs the guide and the kind \"sample\".");
const used = Object.fromEntries(Object.entries(names).map(([sort, all]) => [sort, all.filter(({ id }) => items.some(({ tags }) => [tags[sort]].flat().includes(id)))]));
const text = JSON.stringify({ format: 1, tags: used, items }, null, 1);
if (Buffer.byteLength(text) > MOST_BYTES) throw new Error("The list is too long for the app.");
writeFileSync(path.join(import.meta.dirname, "list.json"), text);
console.log(`list.json: ${items.length} model${items.length === 1 ? "" : "s"}`);

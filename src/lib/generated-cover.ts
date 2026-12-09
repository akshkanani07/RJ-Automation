const palettes = [
  { background: "#eaf6ef", surface: "#ffffff", primary: "#087c5a", secondary: "#7c3aed", highlight: "#e7b65c" },
  { background: "#eef0fb", surface: "#ffffff", primary: "#5b35b2", secondary: "#0b8d68", highlight: "#e7b65c" },
  { background: "#fff5e3", surface: "#ffffff", primary: "#087c5a", secondary: "#5140a6", highlight: "#d99b35" },
  { background: "#e9f2f5", surface: "#ffffff", primary: "#145b76", secondary: "#087c5a", highlight: "#7c3aed" },
] as const;

const connectorPaths = [
  "M72 124C196 124 148 274 265 274S342 124 468 124",
  "M72 274C166 274 186 124 268 124S376 274 468 274",
  "M72 124C170 124 178 198 270 198S370 274 468 274",
  "M72 274C174 274 184 198 270 198S366 124 468 124",
  "M72 198C170 198 174 124 270 124S374 198 468 198",
] as const;

function hashSlug(slug: string): number {
  let hash = 2166136261;
  for (let index = 0; index < slug.length; index += 1) {
    hash ^= slug.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function getGeneratedCoverDesign(slug: string) {
  const hash = hashSlug(slug);
  return {
    ...palettes[hash % palettes.length],
    path: connectorPaths[(hash >>> 8) % connectorPaths.length],
    id: `cover-${hash.toString(36)}`,
  };
}

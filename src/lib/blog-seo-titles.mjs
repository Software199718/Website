const titleTarget = 60;
const brandSuffix = / \| Aryan Gold Buyers$/;
const phrases = [
  [/Live IBJA Rate & (?:Exact|Bulk) Cash Value$/i, "IBJA Rate & Resale Value"],
  [/Live Selling Price & Exact Cash Value Guide$/i, "Selling Price & Resale Value"],
  [/Weight(?: by Design|, Designs)?, Today[’']s (?:Live )?Rate & Resale(?: Value)?$/i, "Weight, Rate & Resale"],
  [/Processing Fee, Documents(?: Required)?, Eligibility, How to Apply$/i, "Fees & Eligibility"],
  [/(?:Complete Conversion Guide|Full Value Revealed)$/i, "Conversion Guide"],
];

function shortenTitle(title) {
  const unbranded = title.replace(brandSuffix, "");
  if (unbranded.length <= titleTarget) return unbranded;
  const compact = phrases.reduce((value, [pattern, replacement]) => value.replace(pattern, replacement), unbranded);
  return compact.length <= titleTarget ? compact : unbranded;
}

export function shortenedBlogTitles(posts) {
  const normalize = title => title.trim().toLowerCase();
  const existing = new Set(posts.map(post => normalize(post.metaTitle)));
  const candidates = posts.flatMap(post => {
    if (post.metaTitle.length <= titleTarget) return [];
    const candidate = shortenTitle(post.metaTitle);
    return candidate.length < post.metaTitle.length && !existing.has(normalize(candidate))
      ? [[post.slug, candidate]]
      : [];
  });
  const counts = new Map();
  for (const [, title] of candidates) {
    const key = normalize(title);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return new Map(candidates.filter(([, title]) => counts.get(normalize(title)) === 1));
}

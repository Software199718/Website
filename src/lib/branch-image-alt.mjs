export function branchImageAlt(branch) {
  if (!branch.image) return "Jewellery shop entrance";
  if (/^AGBPL00[789]-/.test(branch.image)) return "Aryan Gold logo";
  if (branch.image.startsWith("AGBPL000-")) return "Siddhi Nilaya building entrance in Jalahalli";
  return `Aryan Gold Buyers storefront sign at ${branch.name}`;
}

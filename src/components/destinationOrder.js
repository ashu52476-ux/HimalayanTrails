// Keep featured lists in the same order as the full Destinations page.
export const destinationOrder = [
  "shimla", "manali", "spiti", "dharamshala", "dalhousie",
  "kinnaur", "kasol", "chamba", "jibhi-tirthan", "bir-billing",
];

const ranks = new Map(destinationOrder.map((slug, index) => [slug, index]));
const rank = slug => ranks.get(slug) ?? destinationOrder.length;

export function inDestinationOrder(items, getSlug) {
  return [...items].sort((a, b) => rank(getSlug(a)) - rank(getSlug(b)));
}

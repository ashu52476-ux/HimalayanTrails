// Canonical public destination sequence. Keep Chandigarh last, including
// when a featured list uses only a subset or a new destination is introduced.
export const destinationOrder = [
  "shimla", "manali", "spiti", "dharamshala", "dalhousie",
  "kinnaur", "kasol", "chamba", "jibhi-tirthan", "bir-billing", "chandigarh",
];

const ranks = new Map(destinationOrder.map((slug, index) => [slug, index]));
const rank = slug => ranks.get(slug) ?? destinationOrder.length - 1.5;

export function inDestinationOrder(items, getSlug) {
  return [...items].sort((a, b) => rank(getSlug(a)) - rank(getSlug(b)));
}

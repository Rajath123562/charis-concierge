export interface LuxuryProduct {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  tags: string[];
  symbolicMeaning: string;
  estimatedDelivery: string;
}

// Helper to generate self-contained, unblockable luxury badge images
const createLuxuryBadge = (title: string, category: string) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800"><rect width="100%" height="100%" fill="%232A0202"/><rect x="30" y="30" width="540" height="740" fill="none" stroke="%23D4AF37" stroke-width="1.5" stroke-opacity="0.4"/><g transform="translate(300, 340)"><circle r="70" fill="%233A0303" stroke="%23D4AF37" stroke-width="2"/><text y="15" text-anchor="middle" fill="%23D4AF37" font-size="44">✨</text></g><text x="300" y="490" text-anchor="middle" fill="%23D4AF37" font-family="serif" font-size="28" font-weight="bold">${title}</text><text x="300" y="540" text-anchor="middle" fill="%23F3E5D8" opacity="0.6" font-family="sans-serif" font-size="16" letter-spacing="3">${category.toUpperCase()}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

export const LUXURY_CATALOG: LuxuryProduct[] = [
  {
    id: "1",
    name: "Bespoke Horology Tourbillon Watch",
    price: 12500,
    description: "A handcrafted mechanical timepiece featuring an exposed tourbillon and sapphire crystal case.",
    imageUrl: createLuxuryBadge("Tourbillon Watch", "High Horology"),
    tags: ["husband", "father", "anniversary", "watch", "milestone"],
    symbolicMeaning: "A timeless representation of enduring love and the precision of your shared moments.",
    estimatedDelivery: "2-3 Business Days (White Glove Express)"
  },
  {
    id: "2",
    name: "Private Tuscan Vineyard Retreat",
    price: 4500,
    description: "A 3-night private stay in a historic Tuscan villa, including a personalized wine-making masterclass.",
    imageUrl: createLuxuryBadge("Tuscan Retreat", "Exclusive Experience"),
    tags: ["wife", "sister", "parents", "anniversary", "birthday", "travel"],
    symbolicMeaning: "Creating space to disconnect from the world and savor the beauty of shared experiences.",
    estimatedDelivery: "Instant Digital Voucher & Concierge Booking"
  },
  {
    id: "3",
    name: "Custom Diamond Constellation Pendant",
    price: 2800,
    description: "A bespoke 18k gold necklace with diamonds mapped to the exact star constellation of a significant date.",
    imageUrl: "https://placehold.co/600x800/2A0202/D4AF37.png?text=Diamond+Pendant",
    tags: ["wife", "sister", "girlfriend", "birthday", "jewelry", "romantic"],
    symbolicMeaning: "A reminder that the universe aligned the day your paths crossed.",
    estimatedDelivery: "3-5 Business Days (Insured Express)"
  },
  {
    id: "4",
    name: "Artisan Crafted Italian Leather Briefcase",
    price: 950,
    description: "Hand-stitched full-grain Italian leather briefcase with monogramming and brass hardware.",
    imageUrl: createLuxuryBadge("Italian Briefcase", "Leather Goods"),
    tags: ["husband", "brother", "friend", "graduation", "promotion"],
    symbolicMeaning: "A testament to hard work and an investment in their continued success.",
    estimatedDelivery: "2-4 Business Days"
  },
  {
    id: "5",
    name: "Curated Rare First-Edition Archival Book",
    price: 1200,
    description: "A verified first-edition printing preserved in a custom archival display box with gold leaf trim.",
    imageUrl: createLuxuryBadge("First-Edition Book", "Archival Rare"),
    tags: ["sister", "parent", "friend", "birthday", "intellectual", "art"],
    symbolicMeaning: "Honoring their deep appreciation for stories and the timeless nature of knowledge.",
    estimatedDelivery: "2-3 Business Days"
  }
];

export async function findLuxuryGifts(params: { budget: number; tags?: string[] }) {
  let matches = LUXURY_CATALOG.filter((item) => item.price <= params.budget + 1000);
  if (matches.length === 0) {
    matches = LUXURY_CATALOG;
  }
  return matches.slice(0, 3);
}
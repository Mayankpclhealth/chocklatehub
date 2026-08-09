export type Category = "dark" | "milk" | "white" | "pistachio" | "gift";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  price: number;
  weight: string;
  cocoaPercent?: number;
  tagline: string;
  description: string;
  notes: string[];
  featured?: boolean;
  barColor: string;
  wrapColor: string;
}

export const categoryLabels: Record<Category, string> = {
  dark: "Dark",
  milk: "Milk",
  white: "White",
  pistachio: "Pistachio",
  gift: "Gift Box",
};

// 🍫 Add new products here — every new entry automatically shows up
// on the Shop page and gets its own product page at /products/<slug>.
export const products: Product[] = [
  {
    id: "1",
    slug: "midnight-70-dark-bar",
    name: "Midnight 70% Dark Bar",
    category: "dark",
    price: 349,
    weight: "80g",
    cocoaPercent: 70,
    tagline: "Deep, bittersweet, unapologetically dark.",
    description:
      "Slow-conched for a silky snap, our signature dark bar is made with 70% single-origin cocoa. Bold and smoky with a lingering, bittersweet finish — for the purist who takes their chocolate seriously.",
    notes: ["Roasted cocoa", "Dried cherry", "Faint smoke"],
    featured: true,
    barColor: "#3B2013",
    wrapColor: "#7A4B32",
  },
  {
    id: "2",
    slug: "classic-milk-bar",
    name: "Classic Milk Bar",
    category: "milk",
    price: 299,
    weight: "80g",
    cocoaPercent: 38,
    tagline: "Creamy, comforting, endlessly snackable.",
    description:
      "Our best-seller. Real cocoa butter and fresh milk, hand-tempered into a bar that melts slow and smooth. The one we always run out of first.",
    notes: ["Fresh cream", "Toffee", "Malt"],
    featured: true,
    barColor: "#7A4B25",
    wrapColor: "#C9762F",
  },
  {
    id: "3",
    slug: "hazelnut-crunch-bar",
    name: "Hazelnut Crunch Bar",
    category: "milk",
    price: 329,
    weight: "90g",
    cocoaPercent: 42,
    tagline: "Roasted hazelnuts folded into every bite.",
    description:
      "Whole roasted hazelnuts, toasted in-house and folded through creamy milk chocolate for a satisfying crunch in every square.",
    notes: ["Roasted hazelnut", "Caramelised sugar", "Cocoa"],
    featured: true,
    barColor: "#6E4023",
    wrapColor: "#8A5A2A",
  },
  {
    id: "4",
    slug: "pistachio-bliss-bar",
    name: "Pistachio Bliss Bar",
    category: "pistachio",
    price: 399,
    weight: "80g",
    tagline: "Our take on the viral pistachio-kunafa filling.",
    description:
      "A crackling white chocolate shell hiding a rich pistachio-kunafa filling — toasted shredded phyllo, ground pistachio and a hint of cardamom.",
    notes: ["Toasted pistachio", "Crispy kunafa", "Cardamom"],
    featured: true,
    barColor: "#8FA662",
    wrapColor: "#F3EBD8",
  },
  {
    id: "5",
    slug: "white-velvet-bar",
    name: "White Velvet Bar",
    category: "white",
    price: 319,
    weight: "80g",
    tagline: "Smooth, buttery, gently vanilla-kissed.",
    description:
      "Made with real cocoa butter and Madagascar vanilla, this white chocolate bar is silky rather than sickly-sweet — a fan favourite for gifting.",
    notes: ["Madagascar vanilla", "Fresh butter", "Light honey"],
    barColor: "#F1E3C8",
    wrapColor: "#E8C77A",
  },
  {
    id: "6",
    slug: "salted-caramel-truffle-box",
    name: "Salted Caramel Truffle Box",
    category: "gift",
    price: 549,
    weight: "6 pieces",
    tagline: "Oozing caramel centre, dusted in sea salt.",
    description:
      "Six hand-rolled truffles with a molten salted caramel heart, dipped in dark chocolate and finished with a pinch of flaky sea salt. Packed in a foil-lined gift box.",
    notes: ["Salted caramel", "Dark cocoa shell", "Sea salt flakes"],
    featured: true,
    barColor: "#4A2A1C",
    wrapColor: "#D4A54A",
  },
  {
    id: "7",
    slug: "orange-zest-dark-bar",
    name: "Orange Zest Dark Bar",
    category: "dark",
    price: 359,
    weight: "80g",
    cocoaPercent: 65,
    tagline: "Candied orange peel meets bittersweet cocoa.",
    description:
      "65% dark chocolate studded with hand-candied orange peel. Bright, citrusy and a little grown-up — pairs beautifully with coffee.",
    notes: ["Candied orange", "Dark cocoa", "Warm spice"],
    barColor: "#3E210F",
    wrapColor: "#C9762F",
  },
  {
    id: "8",
    slug: "festive-gift-hamper",
    name: "Festive Gift Hamper",
    category: "gift",
    price: 899,
    weight: "Assorted, 400g",
    tagline: "Our full range, boxed up and ribbon-tied.",
    description:
      "A curated hamper with a bit of everything — dark, milk, pistachio and truffles — wrapped in kraft and gold, ready to gift straight from checkout.",
    notes: ["Assorted bars", "Truffle sampler", "Gift ribbon"],
    barColor: "#4A2A1C",
    wrapColor: "#B9852F",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

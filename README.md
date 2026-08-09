# ChocklateHub

A fully responsive Next.js storefront for a chocolate brand — Home, Shop
(product listing), individual product pages, and Contact. Every "Buy"
button and the floating WhatsApp icon open WhatsApp with a pre-filled
order message. No backend, database, or payment gateway needed to launch.

## 1. Run it locally

You need [Node.js](https://nodejs.org) 18+ installed. Then, inside this folder:

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## 2. The one thing you MUST change before launch

Open **`lib/whatsapp.ts`** and replace the dummy number with your real
WhatsApp Business number (country code + number, digits only, no `+`,
no spaces):

```ts
export const WHATSAPP_NUMBER = "919876543210"; // <-- your real number
```

That's it — every Buy button, the floating icon, and the contact form
across the whole site update automatically.

## 3. Adding products

Open **`lib/products.ts`** and add a new object to the `products` array,
e.g.:

```ts
{
  id: "9",
  slug: "coconut-rough-bar",          // used in the URL: /products/coconut-rough-bar
  name: "Coconut Rough Bar",
  category: "milk",                    // "dark" | "milk" | "white" | "pistachio" | "gift"
  price: 329,
  weight: "80g",
  tagline: "Toasted coconut, folded into milk chocolate.",
  description: "A longer paragraph describing the product...",
  notes: ["Toasted coconut", "Vanilla", "Cocoa"],
  featured: false,                     // set true to show on the homepage
  barColor: "#6E4023",                 // color of the illustrated chocolate bar
  wrapColor: "#8A5A2A",                // color of the foil wrapper
},
```

It will instantly appear on the Shop page and get its own detail page —
no other code changes needed.

## 4. Deploying

The easiest option is [Vercel](https://vercel.com) (made by the creators
of Next.js — free tier is enough for this site):

1. Push this folder to a GitHub repo.
2. Go to vercel.com → "Add New Project" → import the repo.
3. Leave all settings as default and click Deploy.

You'll get a live `https://yourproject.vercel.app` URL you can also
connect a custom domain to later.

## 5. Project structure

```
app/
  page.tsx                Home page
  products/page.tsx        Shop / product listing
  products/[slug]/page.tsx Individual product page
  contact/page.tsx         Contact page
  layout.tsx                Fonts, header, footer, WhatsApp float
components/                 Reusable UI (header, footer, product card, icons...)
lib/
  products.ts               Product catalog — edit this to add products
  whatsapp.ts                WhatsApp number + link helper — edit this first
```

## 6. Design

- Colors, fonts and the "chocolate drip" section dividers live in
  `tailwind.config.ts` and `components/DripDivider.tsx`.
- Product art is drawn with SVG in `components/ChocoBar.tsx` (no image
  files needed) — swap in real product photos later by replacing
  `<ChocoBar ... />` with an `<Image />` if you'd like.

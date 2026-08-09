import type { Metadata } from "next";
import CategoryFilter from "@/components/CategoryFilter";
import DripDivider from "@/components/DripDivider";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop — ChocklateHub",
  description: "Browse handcrafted dark, milk, white and pistachio chocolate bars, truffles and gift boxes.",
};

export default function ProductsPage() {
  return (
    <>
      <section className="relative bg-cocoa-900 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 pt-4 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-gold-400/80">Full menu</p>
          <h1 className="mt-3 font-display text-4xl text-cream-50 sm:text-5xl">Shop our chocolate</h1>
          <p className="mt-3 max-w-lg text-cream-100/60">
            Every bar below is made in small batches. Tap Buy to order straight
            through WhatsApp — no account, no checkout forms.
          </p>
        </div>
        <DripDivider color="#2B1710" className="absolute bottom-0 left-0" />
      </section>

      <section className="bg-cream-50 py-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <CategoryFilter products={products} />
        </div>
      </section>
    </>
  );
}

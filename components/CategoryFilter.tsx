"use client";

import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import { Category, categoryLabels, Product } from "@/lib/products";

export default function CategoryFilter({ products }: { products: Product[] }) {
  const [active, setActive] = useState<Category | "all">("all");

  const categories = useMemo(() => {
    const present = new Set(products.map((p) => p.category));
    return (Object.keys(categoryLabels) as Category[]).filter((c) => present.has(c));
  }, [products]);

  const filtered = active === "all" ? products : products.filter((p) => p.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setActive("all")}
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            active === "all"
              ? "bg-cocoa-900 text-cream-50"
              : "border border-cocoa-900/15 text-cocoa-900/70 hover:border-cocoa-900/40"
          }`}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              active === c
                ? "bg-cocoa-900 text-cream-50"
                : "border border-cocoa-900/15 text-cocoa-900/70 hover:border-cocoa-900/40"
            }`}
          >
            {categoryLabels[c]}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 text-center text-cocoa-700/60">No products in this category yet — check back soon.</p>
      )}
    </div>
  );
}

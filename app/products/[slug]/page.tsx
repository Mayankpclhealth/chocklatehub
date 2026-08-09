import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ChocoBar from "@/components/ChocoBar";
import ProductCard from "@/components/ProductCard";
import QuantityBuyBox from "@/components/QuantityBuyBox";
import { ArrowRightIcon } from "@/components/icons";
import { categoryLabels, getProductBySlug, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) return {};
  return {
    title: `${product.name} — ChocklateHub`,
    description: product.tagline,
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 3);

  return (
    <section className="bg-cream-50 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <nav className="mb-8 flex items-center gap-2 text-sm text-cocoa-700/60">
          <Link href="/" className="hover:text-cocoa-900">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-cocoa-900">Shop</Link>
          <span>/</span>
          <span className="text-cocoa-900">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          <div className="flex items-center justify-center rounded-3xl bg-gradient-to-br from-cream-100 to-cream-200 p-10">
            <ChocoBar
              id={product.slug}
              barColor={product.barColor}
              wrapColor={product.wrapColor}
              className="h-80 w-auto -rotate-2 drop-shadow-2xl"
            />
          </div>

          <div>
            <span className="rounded-full bg-cocoa-900 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-gold-300">
              {categoryLabels[product.category]}
              {product.cocoaPercent ? ` · ${product.cocoaPercent}% cocoa` : ""}
            </span>
            <h1 className="mt-4 font-display text-3xl text-cocoa-900 sm:text-4xl">{product.name}</h1>
            <p className="mt-2 text-cocoa-700/70">{product.tagline}</p>
            <p className="mt-5 leading-relaxed text-cocoa-900/80">{product.description}</p>

            <div className="mt-6">
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-cocoa-700/50">Tasting notes</p>
              <div className="flex flex-wrap gap-2">
                {product.notes.map((n) => (
                  <span key={n} className="rounded-full border border-cocoa-900/15 px-3 py-1 text-xs text-cocoa-900/80">
                    {n}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <QuantityBuyBox product={product} />
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-20">
            <div className="flex items-end justify-between">
              <h2 className="font-display text-2xl text-cocoa-900">You might also like</h2>
              <Link href="/products" className="inline-flex items-center gap-1.5 text-sm font-semibold text-cocoa-900 hover:text-gold-500">
                All products
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

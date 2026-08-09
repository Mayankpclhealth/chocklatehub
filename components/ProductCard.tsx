import Link from "next/link";
import ChocoBar from "./ChocoBar";
import { WhatsAppIcon } from "./icons";
import { Product, categoryLabels } from "@/lib/products";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export default function ProductCard({ product }: { product: Product }) {
  const message = `Hi ChocklateHub! I'd like to order:\n\n${product.name} (${product.weight}) — ₹${product.price}\n\nPlease confirm availability.`;

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-cocoa-900/5 bg-cream-50 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-cocoa-900/10">
      <div className="relative flex items-center justify-center bg-gradient-to-b from-cream-100 to-cream-200 p-6">
        <span className="absolute left-3 top-3 rounded-full bg-cocoa-900/90 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-gold-300">
          {categoryLabels[product.category]}
        </span>
        <ChocoBar
          id={product.slug}
          barColor={product.barColor}
          wrapColor={product.wrapColor}
          className="h-44 w-auto drop-shadow-lg transition-transform duration-300 group-hover:-rotate-2 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="font-display text-xl leading-tight text-cocoa-900">{product.name}</h3>
        <p className="text-sm text-cocoa-700/70">{product.tagline}</p>

        <div className="mt-1 flex items-center justify-between">
          <span className="font-mono text-lg text-cocoa-900">₹{product.price}</span>
          <span className="text-xs text-cocoa-700/60">{product.weight}</span>
        </div>

        <div className="mt-3 flex gap-2">
          <Link
            href={`/products/${product.slug}`}
            className="flex-1 rounded-full border border-cocoa-900/20 px-4 py-2 text-center text-sm font-medium text-cocoa-900 transition hover:border-cocoa-900 hover:bg-cocoa-900 hover:text-cream-50"
          >
            View
          </Link>
          <a
            href={buildWhatsAppLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#1ebe57]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Buy
          </a>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { MinusIcon, PlusIcon, WhatsAppIcon } from "./icons";
import { Product } from "@/lib/products";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export default function QuantityBuyBox({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);
  const total = product.price * qty;

  const message = `Hi ChocklateHub! I'd like to order:\n\n${product.name} (${product.weight})\nQty: ${qty}\nTotal: ₹${total}\n\nPlease confirm availability.`;

  return (
    <div className="rounded-2xl border border-cocoa-900/10 bg-cream-50 p-6">
      <div className="flex items-center justify-between">
        <span className="font-mono text-2xl text-cocoa-900">₹{total}</span>
        <span className="text-sm text-cocoa-700/60">{product.weight}</span>
      </div>

      <div className="mt-5 flex items-center gap-4">
        <span className="text-sm font-medium text-cocoa-900/70">Quantity</span>
        <div className="flex items-center rounded-full border border-cocoa-900/15">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="flex h-9 w-9 items-center justify-center text-cocoa-900 transition hover:text-gold-500"
            aria-label="Decrease quantity"
          >
            <MinusIcon />
          </button>
          <span className="w-8 text-center font-mono text-sm text-cocoa-900">{qty}</span>
          <button
            onClick={() => setQty((q) => Math.min(20, q + 1))}
            className="flex h-9 w-9 items-center justify-center text-cocoa-900 transition hover:text-gold-500"
            aria-label="Increase quantity"
          >
            <PlusIcon />
          </button>
        </div>
      </div>

      <a
        href={buildWhatsAppLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-base font-semibold text-white transition hover:bg-[#1ebe57]"
      >
        <WhatsAppIcon className="h-5 w-5" />
        Buy on WhatsApp
      </a>
      <p className="mt-3 text-center text-xs text-cocoa-700/50">
        Tapping this opens WhatsApp with your order pre-filled — just hit send.
      </p>
    </div>
  );
}

"use client";

import { FormEvent, useState } from "react";
import { WhatsAppIcon } from "./icons";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const text = `Hi ChocklateHub! My name is ${name || "—"}.\n\n${message || "I'd like to know more about your chocolates."}`;
    window.open(buildWhatsAppLink(text), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-cocoa-900">
          Your name
        </label>
        <input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          type="text"
          placeholder="Priya Sharma"
          className="w-full rounded-xl border border-cocoa-900/15 bg-white px-4 py-3 text-cocoa-900 outline-none transition placeholder:text-cocoa-700/40 focus-visible:border-gold-500 focus-visible:ring-2 focus-visible:ring-gold-400/40"
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-cocoa-900">
          Message
        </label>
        <textarea
          id="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={5}
          placeholder="I'd like to order a gift hamper for a birthday..."
          className="w-full rounded-xl border border-cocoa-900/15 bg-white px-4 py-3 text-cocoa-900 outline-none transition placeholder:text-cocoa-700/40 focus-visible:border-gold-500 focus-visible:ring-2 focus-visible:ring-gold-400/40"
        />
      </div>
      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-base font-semibold text-white transition hover:bg-[#1ebe57] sm:w-auto"
      >
        <WhatsAppIcon className="h-5 w-5" />
        Send on WhatsApp
      </button>
    </form>
  );
}

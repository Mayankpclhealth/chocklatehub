import Link from "next/link";
import { InstagramIcon, WhatsAppIcon } from "./icons";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export default function Footer() {
  const contactLink = buildWhatsAppLink("Hi ChocklateHub! I have a question.");

  return (
    <footer className="bg-cocoa-900 text-cream-100/70">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl text-cream-50">
            Chock<span className="text-gold-400">late</span>Hub
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed">
            Small-batch chocolate, tempered by hand and wrapped with care.
            Made fresh, ordered on WhatsApp, delivered with love.
          </p>
          <div className="mt-4 flex gap-4">
            <a
              href="https://www.instagram.com/chocklatehub/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-cream-100/70 transition hover:text-gold-300"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a
              href={contactLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="text-cream-100/70 transition hover:text-gold-300"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div>
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-gold-400/80">Explore</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="transition hover:text-cream-50">Home</Link></li>
            <li><Link href="/products" className="transition hover:text-cream-50">Shop All</Link></li>
            <li><Link href="/contact" className="transition hover:text-cream-50">Contact</Link></li>
          </ul>
        </div>

        <div>
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-gold-400/80">Get in touch</p>
          <ul className="space-y-2 text-sm">
            <li>Meerut, Uttar Pradesh, India</li>
            <li>
              <a href={contactLink} target="_blank" rel="noopener noreferrer" className="transition hover:text-cream-50">
                Order on WhatsApp
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/chocklatehub/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-cream-50"
              >
                @chocklatehub
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream-100/10 px-5 py-5 text-center text-xs text-cream-100/40 sm:px-8">
        © {new Date().getFullYear()} ChocklateHub. All rights reserved.
      </div>
    </footer>
  );
}

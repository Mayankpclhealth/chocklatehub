"use client";

import { useState } from "react";
import Link from "next/link";
import { MenuIcon, CloseIcon, InstagramIcon } from "./icons";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-cream-100/10 bg-cocoa-900/95 backdrop-blur supports-[backdrop-filter]:bg-cocoa-900/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/" className="font-display text-2xl tracking-tight text-cream-50">
          Chock<span className="text-gold-400">late</span>Hub
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-cream-100/80 transition hover:text-gold-300"
            >
              {l.label}
            </Link>
          ))}
          <a
            href="https://www.instagram.com/chocklatehub/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="ChocklateHub on Instagram"
            className="text-cream-100/80 transition hover:text-gold-300"
          >
            <InstagramIcon className="h-5 w-5" />
          </a>
          <Link
            href="/products"
            className="rounded-full bg-gold-400 px-5 py-2 text-sm font-semibold text-cocoa-900 transition hover:bg-gold-300"
          >
            Order Now
          </Link>
        </nav>

        <button
          onClick={() => setOpen((v) => !v)}
          className="rounded-md p-1 text-cream-50 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-cream-100/10 bg-cocoa-900 px-5 pb-6 md:hidden">
          <nav className="flex flex-col gap-4 pt-4">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-base font-medium text-cream-100/90"
              >
                {l.label}
              </Link>
            ))}
            <a
              href="https://www.instagram.com/chocklatehub/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-base font-medium text-cream-100/90"
            >
              Instagram
            </a>
            <Link
              href="/products"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-gold-400 px-5 py-2 text-center text-sm font-semibold text-cocoa-900"
            >
              Order Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

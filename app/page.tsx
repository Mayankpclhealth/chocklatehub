import Link from "next/link";
import ChocoBar from "@/components/ChocoBar";
import DripDivider from "@/components/DripDivider";
import ProductCard from "@/components/ProductCard";
import { ArrowRightIcon, CacaoIcon, InstagramIcon, LeafIcon, TruckIcon, WhatsAppIcon } from "@/components/icons";
import { products } from "@/lib/products";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const featured = products.filter((p) => p.featured).slice(0, 4);

export default function HomePage() {
  const orderLink = buildWhatsAppLink("Hi ChocklateHub! I'd love to place an order.");

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-cocoa-900">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-20 pt-14 sm:px-8 sm:pt-20 md:grid-cols-2 md:pb-28 md:pt-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-gold-300">
              Small-batch • Meerut, India
            </span>
            <h1 className="mt-6 font-display text-5xl leading-[1.05] text-cream-50 sm:text-6xl">
              Chocolate,
              <br />
              <span className="italic text-gold-400">melted</span> with care.
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-cream-100/70 sm:text-lg">
              Hand-tempered bars, truffles and gift boxes made in small batches.
              No middlemen, no stock rooms — just message us on WhatsApp and
              we&apos;ll get it to you fresh.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-6 py-3.5 text-sm font-semibold text-cocoa-900 transition hover:bg-gold-300"
              >
                Shop the range
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <a
                href={orderLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-cream-100/25 px-6 py-3.5 text-sm font-semibold text-cream-50 transition hover:border-cream-100/60"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Order on WhatsApp
              </a>
            </div>
          </div>

          <div className="relative flex justify-center md:justify-end">
            <div className="absolute -inset-10 -z-10 rounded-full bg-gold-400/10 blur-3xl" />
            <ChocoBar
              id="hero"
              barColor="#3B2013"
              wrapColor="#7A4B32"
              className="h-72 w-auto -rotate-3 drop-shadow-2xl sm:h-80 md:h-96"
            />
          </div>
        </div>
        <DripDivider color="#2B1710" className="absolute bottom-0 left-0" />
      </section>

      {/* FEATURE STRIP */}
      <section className="bg-cream-50 pb-20 pt-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 sm:grid-cols-3 sm:px-8">
          {[
            { icon: CacaoIcon, title: "Premium Cacao", copy: "Sourced from single-origin beans, tempered by hand for a clean snap." },
            { icon: LeafIcon, title: "Small-Batch Fresh", copy: "Made in limited batches every week — nothing sits on a shelf for long." },
            { icon: TruckIcon, title: "Quick Local Dispatch", copy: "Order on WhatsApp and we'll confirm dispatch within hours." },
          ].map((f) => (
            <div key={f.title} className="flex flex-col items-start gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-cocoa-900 text-gold-300">
                <f.icon className="h-5 w-5" />
              </span>
              <h3 className="font-display text-lg text-cocoa-900">{f.title}</h3>
              <p className="text-sm leading-relaxed text-cocoa-700/70">{f.copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="bg-cream-100 py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-gold-500">Fan favourites</p>
              <h2 className="mt-2 font-display text-3xl text-cocoa-900 sm:text-4xl">Bestsellers this week</h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-cocoa-900 transition hover:text-gold-500"
            >
              View full menu
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="relative bg-cocoa-900 py-24">
        <DripDivider color="#F6EDE0" className="absolute top-0 left-0 rotate-180" />
        <div className="mx-auto max-w-3xl px-5 pt-8 text-center sm:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-gold-400/80">Our story</p>
          <h2 className="mt-3 font-display text-3xl italic text-cream-50 sm:text-4xl">
            &ldquo;We started ChocklateHub in a home kitchen with one tempering slab and a lot of trial and error.&rdquo;
          </h2>
          <p className="mt-6 text-base leading-relaxed text-cream-100/60">
            Every bar is still poured, scored and wrapped by hand in small batches —
            no factory lines, no preservatives. Just cocoa butter, good ingredients,
            and orders that go straight from our kitchen to your WhatsApp chat.
          </p>
        </div>
      </section>

      {/* INSTAGRAM STRIP */}
      <section className="bg-cream-50 py-20">
        <div className="mx-auto max-w-6xl px-5 text-center sm:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-gold-500">Behind the scenes</p>
          <h2 className="mt-2 font-display text-3xl text-cocoa-900 sm:text-4xl">Follow @chocklatehub</h2>
          <a
            href="https://www.instagram.com/chocklatehub/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-cocoa-900 transition hover:text-gold-500"
          >
            <InstagramIcon className="h-4 w-4" />
            See our latest chocolate on Instagram
          </a>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {featured.map((p) => (
              <a
                key={p.id}
                href="https://www.instagram.com/chocklatehub/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex aspect-square items-center justify-center rounded-xl border border-cocoa-900/10 bg-gradient-to-br from-cream-100 to-cream-200 p-4 transition hover:shadow-lg"
              >
                <ChocoBar
                  id={`ig-${p.slug}`}
                  barColor={p.barColor}
                  wrapColor={p.wrapColor}
                  className="h-24 w-auto transition-transform duration-300 group-hover:scale-110"
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="bg-gold-400 py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 text-center sm:flex-row sm:px-8 sm:text-left">
          <div>
            <h2 className="font-display text-2xl text-cocoa-900 sm:text-3xl">Craving something sweet?</h2>
            <p className="mt-2 text-cocoa-900/70">Message us on WhatsApp — most orders confirmed within the hour.</p>
          </div>
          <a
            href={orderLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-cocoa-900 px-7 py-3.5 text-sm font-semibold text-cream-50 transition hover:bg-cocoa-800"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Chat with us
          </a>
        </div>
      </section>
    </>
  );
}

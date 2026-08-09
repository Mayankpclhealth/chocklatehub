import Link from "next/link";
import ChocoBar from "@/components/ChocoBar";

export default function NotFound() {
  return (
    <section className="flex flex-col items-center justify-center gap-6 bg-cream-50 px-5 py-24 text-center">
      <ChocoBar id="404" barColor="#3B2013" wrapColor="#7A4B32" className="h-40 w-auto -rotate-6 opacity-80" />
      <h1 className="font-display text-3xl text-cocoa-900">This bar&apos;s been eaten.</h1>
      <p className="max-w-sm text-cocoa-700/70">
        We couldn&apos;t find that page. Maybe it melted — try heading back to the shop.
      </p>
      <Link
        href="/products"
        className="rounded-full bg-cocoa-900 px-6 py-3 text-sm font-semibold text-cream-50 transition hover:bg-cocoa-800"
      >
        Back to shop
      </Link>
    </section>
  );
}

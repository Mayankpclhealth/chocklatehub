import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import DripDivider from "@/components/DripDivider";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact — ChocklateHub",
  description: "Get in touch with ChocklateHub on WhatsApp or Instagram.",
};

export default function ContactPage() {
  const orderLink = buildWhatsAppLink("Hi ChocklateHub! I have a question.");

  return (
    <>
      <section className="relative bg-cocoa-900 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 pt-4 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-gold-400/80">Say hello</p>
          <h1 className="mt-3 font-display text-4xl text-cream-50 sm:text-5xl">Get in touch</h1>
          <p className="mt-3 max-w-lg text-cream-100/60">
            Questions about an order, bulk gifting, or a custom flavour? We reply fastest on WhatsApp.
          </p>
        </div>
        <DripDivider color="#2B1710" className="absolute bottom-0 left-0" />
      </section>

      <section className="bg-cream-50 py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 sm:px-8 md:grid-cols-5">
          <div className="md:col-span-3">
            <h2 className="font-display text-2xl text-cocoa-900">Send us a message</h2>
            <p className="mt-2 text-sm text-cocoa-700/60">
              Fill this in and it&apos;ll open WhatsApp with your message ready to send.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>

          <div className="space-y-4 md:col-span-2">
            <a
              href={orderLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 rounded-2xl border border-cocoa-900/10 bg-cream-100 p-5 transition hover:border-[#25D366]/40"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
                <WhatsAppIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold text-cocoa-900">WhatsApp</p>
                <p className="text-sm text-cocoa-700/70">Fastest way to reach us — tap to start chatting.</p>
              </div>
            </a>

            <a
              href="https://www.instagram.com/chocklatehub/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 rounded-2xl border border-cocoa-900/10 bg-cream-100 p-5 transition hover:border-cocoa-900/30"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cocoa-900 text-gold-300">
                <InstagramIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold text-cocoa-900">Instagram</p>
                <p className="text-sm text-cocoa-700/70">@chocklatehub — see what&apos;s fresh out of the kitchen.</p>
              </div>
            </a>

            <div className="rounded-2xl border border-cocoa-900/10 bg-cream-100 p-5">
              <p className="font-semibold text-cocoa-900">Based in</p>
              <p className="mt-1 text-sm text-cocoa-700/70">Meerut, Uttar Pradesh, India</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

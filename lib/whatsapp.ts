// ⚠️ REPLACE THIS with your real WhatsApp number before going live.
// Format: country code + number, digits only, no "+", no spaces.
// Example for India: "919876543210"
export const WHATSAPP_NUMBER = "911234567890";

/**
 * Builds a wa.me deep link that opens WhatsApp with a pre-filled message.
 * Works on desktop (WhatsApp Web) and mobile (WhatsApp app) alike.
 */
export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

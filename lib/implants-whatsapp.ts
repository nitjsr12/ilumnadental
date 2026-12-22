import { siteConfig } from "@/lib/site-config";

export const IMPLANTS_WHATSAPP_MESSAGE =
  "Hi, I'm interested in dental implants at iLUMNA Dental. I'd like to book a consultation. Please share the details.";

export function implantsWhatsAppUrl(message: string = IMPLANTS_WHATSAPP_MESSAGE): string {
  const phone = siteConfig.contact.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

import { siteConfig } from "@/lib/site-config";

export const INVISALIGN_WHATSAPP_MESSAGE =
  "Hi, I'm interested in Invisalign clear aligners at iLUMNA Dental. I'd like to book a free consultation. Please share the details.";

export function invisalignWhatsAppUrl(message: string = INVISALIGN_WHATSAPP_MESSAGE): string {
  const phone = siteConfig.contact.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
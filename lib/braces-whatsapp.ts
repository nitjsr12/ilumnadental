import { siteConfig } from "@/lib/site-config";

export const BRACES_WHATSAPP_MESSAGE =
  "Hi, I'm interested in dental braces at iLUMNA Dental. I'd like to book a free consultation. Please share the details.";

export function bracesWhatsAppUrl(message: string = BRACES_WHATSAPP_MESSAGE): string {
  const phone = siteConfig.contact.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

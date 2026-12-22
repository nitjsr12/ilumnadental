import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { implantsWhatsAppUrl } from "@/lib/implants-whatsapp";
import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  className?: string;
  message?: string;
};

/** Primary Dental Implants CTA — opens WhatsApp with a pre-filled consultation message */
export function ImplantsWhatsAppCta({ children, className, message }: Props) {
  return (
    <Link
      href={implantsWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-[transform,box-shadow] duration-300 hover:scale-[1.02]",
        className,
      )}
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden />
      {children}
    </Link>
  );
}

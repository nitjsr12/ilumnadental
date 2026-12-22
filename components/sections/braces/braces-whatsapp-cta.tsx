import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { bracesWhatsAppUrl } from "@/lib/braces-whatsapp";
import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  className?: string;
};

/** Primary Braces CTA — opens WhatsApp with the pre-filled consultation message */
export function BracesWhatsAppCta({ children, className }: Props) {
  return (
    <Link
      href={bracesWhatsAppUrl()}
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
import { SITE } from "@/lib/site";

/** WhatsApp chat icon (outline bubble with handset). */
export function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path d="M3 21l1.6-4.7A9 9 0 1 1 7.8 19.4L3 21Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M8.9 7.4c-.3 0-.6.1-.8.4-.3.3-.9.9-.9 2.2s.9 2.6 1.1 2.8c.1.2 1.8 2.9 4.5 3.9 2.2.9 2.7.7 3.1.7.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.1.2-1.3-.1-.1-.3-.2-.6-.3l-1.7-.8c-.3-.1-.5-.1-.7.1l-.8 1c-.1.2-.3.2-.6.1-.3-.1-1.1-.4-2.1-1.3-.8-.7-1.3-1.6-1.5-1.8-.2-.3 0-.4.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.4Z" fill="currentColor" />
    </svg>
  );
}

/** Prefilled WhatsApp greeting: names the company, the website and, when known, the page. */
export function whatsappText(context?: string) {
  const page = context ? ` (page: ${context})` : "";
  return `Hello Million Dollar Funnel team! I found you on your website milliondollarfunnels.us${page}. I'd like to talk about getting more leads for my business.`;
}

/** wa.me link with the prefilled greeting. Uses the US number unless another wa.me base is given. */
export function whatsappHref(context?: string, base: string = SITE.whatsapp) {
  return `${base}?text=${encodeURIComponent(whatsappText(context))}`;
}

/**
 * Inline "Chat on WhatsApp" button. Clicks are counted site-wide by
 * WaClickTracker (any wa.me link), using data-wa as the placement name.
 */
export default function WhatsAppButton({
  context,
  placement,
  label = "Chat on WhatsApp",
  variant = "solid",
  className = "",
}: {
  context?: string;
  placement: string;
  label?: string;
  variant?: "solid" | "ghost" | "link";
  className?: string;
}) {
  const cls =
    variant === "link"
      ? "rt-link inline-flex items-center gap-1.5"
      : `${variant === "solid" ? "mdf-cta-btn" : "mdf-ghost-btn"} inline-flex items-center gap-2`;
  return (
    <a
      href={whatsappHref(context)}
      target="_blank"
      rel="noopener noreferrer"
      data-wa={placement}
      className={`${cls} ${className}`.trim()}
    >
      <WhatsAppIcon size={variant === "link" ? 16 : 19} />
      {label}
    </a>
  );
}

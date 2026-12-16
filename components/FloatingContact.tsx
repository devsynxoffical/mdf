"use client";

import { track } from "@/lib/track";
import { SITE } from "@/lib/site";

const ITEMS = [
  {
    key: "whatsapp",
    label: "Chat on WhatsApp",
    href: SITE.whatsapp,
    external: true,
    icon: (<><path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.6L3 21Z" /><path d="M9 8.2c-.3 1 .2 2.6 1.7 4.1 1.5 1.5 3.1 2 4.1 1.700l.9-1.3-1.9-1-0.8.7c-.7-.3-1.6-1.2-1.9-1.900l.7-.8-1-1.900L9 8.200Z" fill="currentColor" stroke="none" /></>),
  },
  {
    key: "call",
    label: `Call ${SITE.phoneDisplay}`,
    href: `tel:${SITE.phone}`,
    external: false,
    icon: (<path d="M5 3h3.500l1.5 4.5-2 1.500a12 12 0 0 0 7 7l1.5-2 4.5 1.500V19a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z" />),
  },
  {
    key: "email",
    label: `Email ${SITE.email}`,
    href: `mailto:${SITE.email}`,
    external: false,
    icon: (<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3.5 7l8.5 6 8.5-6" /></>),
  },
];

/** Floating WhatsApp, call and email buttons, shown on every page. */
export default function FloatingContact() {
  return (
    <div className="mdf-float" aria-label="Contact us">
      {ITEMS.map((it) => (
        <a
          key={it.key}
          href={it.href}
          className={`mdf-float-btn mdf-float-${it.key}`}
          aria-label={it.label}
          title={it.label}
          data-contact={it.key}
          onClick={() => track("contact_click", { method: it.key, placement: "floating" })}
          {...(it.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {it.icon}
          </svg>
        </a>
      ))}
    </div>
  );
}

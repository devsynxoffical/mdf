"use client";

import { useState } from "react";
import { track } from "@/lib/track";
import { SITE } from "@/lib/site";
import { playTick } from "@/components/audio/SoundToggle";

/** Footer newsletter: saves the email through the site's lead endpoint. */
export default function FooterNewsletter() {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [email, setEmail] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    playTick();
    setState("sending");
    try {
      const r = await fetch("/api/lead.php", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: "Newsletter subscriber", email, niche: "Newsletter signup", page: window.location.href }),
      });
      if (!r.ok) throw new Error(String(r.status));
      track("sign_up", { method: "footer_newsletter" });
      setState("ok");
      setEmail("");
    } catch {
      setState("error");
    }
  };

  return (
    <div>
      <form onSubmit={submit} className="flex border-t border-white/10">
        <label htmlFor="footer-email" className="sr-only">
          Your email
        </label>
        <input
          id="footer-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email"
          className="h-16 min-w-0 flex-1 bg-transparent px-6 font-sans text-[18px] text-white outline-none placeholder:text-slate-500 focus:bg-white/[0.03] lg:px-8"
        />
        <button
          type="submit"
          className="h-16 shrink-0 bg-[#1254EC] px-7 font-sans text-[15px] font-bold text-white transition-colors hover:bg-white hover:text-[#1254EC]"
        >
          {state === "ok" ? "Joined" : state === "sending" ? "Joining" : "Join"}
        </button>
      </form>
      {state !== "idle" && state !== "sending" && (
        <p className="px-6 pt-3 font-sans text-[13px] text-slate-400 lg:px-8" role="status">
          {state === "ok" ? (
            "You are on the list. Watch your inbox."
          ) : (
            <>
              Could not save your email right now. Please email{" "}
              <a href={`mailto:${SITE.email}?subject=${encodeURIComponent("Add me to the list")}`} className="text-[#7FA8FF] underline">
                {SITE.email}
              </a>
              .
            </>
          )}
        </p>
      )}
    </div>
  );
}

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => {
        playTick();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
      className="inline-flex items-center gap-2 font-sans text-[13px] font-semibold text-slate-400 transition-colors hover:text-white"
    >
      Back to top
      <span aria-hidden className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15">
        ↑
      </span>
    </button>
  );
}

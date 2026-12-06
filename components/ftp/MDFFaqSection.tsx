"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { SITE } from "@/lib/site";
import { FAQS_DATA, type FAQItem } from "@/lib/homeFaq";

const countCat = (cat: FAQItem["cat"]) => FAQS_DATA.filter((f) => f.cat === cat).length;

/**
 * ( 07 ) FAQ, chat-style layout ported from Funnels That Print, re-themed for MDF.
 * Styles live in app/ftp-sections.css, scoped under `.mdf-ftp`.
 */
export default function MDFFaqSection() {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [customQuestion, setCustomQuestion] = useState<string>("");
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [displayedAnswer, setDisplayedAnswer] = useState<string>(FAQS_DATA[0].a);
  const [userSubmittedQ, setUserSubmittedQ] = useState<string | null>(null);

  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const listRef = useRef<HTMLOListElement>(null);

  // Filtered indices based on tab and search
  const visibleIndices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FAQS_DATA.map((item, idx) => ({ ...item, idx })).filter(
      (item) =>
        (activeTab === "all" || item.cat === activeTab) &&
        (!q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q))
    ).map((item) => item.idx);
  }, [activeTab, searchQuery]);

  // When selected question changes, animate the response typing
  useEffect(() => {
    if (userSubmittedQ) {
      setUserSubmittedQ(null);
    }

    const currentFaq = FAQS_DATA[selectedIdx];
    if (!currentFaq) return;

    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);

    setIsTyping(true);
    setDisplayedAnswer("");

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setIsTyping(false);
      setDisplayedAnswer(currentFaq.a);
      return;
    }

    typingTimeoutRef.current = setTimeout(() => {
      setIsTyping(false);
      const words = currentFaq.a.split(" ");
      let k = 0;
      function typeWord() {
        if (k <= words.length) {
          setDisplayedAnswer(words.slice(0, k).join(" "));
          k++;
          typingTimeoutRef.current = setTimeout(typeWord, 18);
        }
      }
      typeWord();
    }, 450);

    return () => {
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    };
  }, [selectedIdx]);

  const handleSelect = (idx: number, scrollIntoList = false) => {
    setSelectedIdx(idx);
    if (scrollIntoList && listRef.current) {
      const btn = listRef.current.querySelector<HTMLElement>(`[data-i="${idx}"]`);
      if (btn) {
        listRef.current.scrollTo({
          top: btn.offsetTop - listRef.current.offsetTop - 60,
          behavior: "smooth",
        });
      }
    }
  };

  const handleStep = (direction: 1 | -1) => {
    if (!visibleIndices.length) return;
    const currentPos = visibleIndices.indexOf(selectedIdx);
    const nextPos =
      currentPos === -1
        ? 0
        : (currentPos + direction + visibleIndices.length) % visibleIndices.length;
    handleSelect(visibleIndices[nextPos], true);
  };

  const handleAskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = customQuestion.trim();
    if (!q) return;

    setUserSubmittedQ(q);
    setCustomQuestion("");

    setTimeout(() => {
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(
        "Question from the website"
      )}&body=${encodeURIComponent(q)}`;
    }, 1200);
  };

  const currentFaq = FAQS_DATA[selectedIdx];

  // Related questions in same category
  const relatedIndices = useMemo(() => {
    if (!currentFaq) return [];
    return FAQS_DATA.map((item, idx) => idx)
      .filter((idx) => idx !== selectedIdx && FAQS_DATA[idx].cat === currentFaq.cat)
      .slice(0, 2);
  }, [selectedIdx, currentFaq]);

  return (
    <div className="mdf-ftp mdf-faq-v2">
    <section className="sec box" id="faq">
      <div className="fx-head">
        <div>
          <div className="eyebrow mono">The Questions</div>
          <h2 className="mh2">
            <span>Before You</span>
            <span className="sky">Book.</span>
          </h2>
          <p className="lead">
            Tap any question and our strategy desk answers it straight, the
            same way we would on a call.
          </p>
        </div>
        <div className="fx-stats">
          <div>
            <b>3-4 wks</b>
            <span>to go live</span>
          </div>
          <div>
            <b>&lt;24h</b>
            <span>reply time</span>
          </div>
          <div>
            <b>200+</b>
            <span>live case studies</span>
          </div>
        </div>
      </div>

      <div className="fx" id="fx">
        <aside className="fx-l">
          <label className="fx-search">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              id="fxs"
              type="search"
              placeholder="Search questions"
              aria-label="Search questions"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </label>

          <div className="fx-tabs" id="fxt">
            <button
              type="button"
              className={activeTab === "all" ? "on" : ""}
              onClick={() => setActiveTab("all")}
            >
              All <b>{FAQS_DATA.length}</b>
            </button>
            <button
              type="button"
              className={activeTab === "build" ? "on" : ""}
              onClick={() => setActiveTab("build")}
            >
              Builds <b>{countCat("build")}</b>
            </button>
            <button
              type="button"
              className={activeTab === "auto" ? "on" : ""}
              onClick={() => setActiveTab("auto")}
            >
              Automation <b>{countCat("auto")}</b>
            </button>
            <button
              type="button"
              className={activeTab === "work" ? "on" : ""}
              onClick={() => setActiveTab("work")}
            >
              Working together <b>{countCat("work")}</b>
            </button>
          </div>

          <ol className="fx-list" id="fxl" ref={listRef}>
            {FAQS_DATA.map((item, idx) => {
              const isVisible = visibleIndices.includes(idx);
              const isSelected = selectedIdx === idx;
              return (
                <li key={item.q} className={isVisible ? "" : "hide"}>
                  <button
                    type="button"
                    data-i={idx}
                    className={isSelected ? "on" : ""}
                    onClick={() => handleSelect(idx)}
                  >
                    <span className="n">{String(idx + 1).padStart(2, "0")}</span>
                    <span>{item.q}</span>
                    <i aria-hidden="true">+</i>
                  </button>
                </li>
              );
            })}
          </ol>

          {visibleIndices.length === 0 && (
            <div className="fx-empty on" id="fxe">
              No match. Ask it below and we will answer.
            </div>
          )}
        </aside>

        <div className="fx-r">
          <div className="fx-top">
            <span className="fx-av">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/mdf-logo-white-168.webp" width={59} height={84} alt="" loading="lazy" />
            </span>
            <div>
              <b>MDF Strategy Desk</b>
              <small>
                <i className="fx-online" /> Online · replies within a day
              </small>
            </div>
            <span className="fx-ct" id="fxc">
              <em>{String(selectedIdx + 1).padStart(2, "0")}</em> /{" "}
              {FAQS_DATA.length}
            </span>
            <div className="fx-nav">
              <button
                type="button"
                id="fxp"
                aria-label="Previous question"
                onClick={() => handleStep(-1)}
              >
                &larr;
              </button>
              <button
                type="button"
                id="fxn"
                aria-label="Next question"
                onClick={() => handleStep(1)}
              >
                &rarr;
              </button>
            </div>
          </div>

          <div className="fx-chat" id="fxchat" aria-live="polite">
            {userSubmittedQ ? (
              <>
                <div className="fx-m u">{userSubmittedQ}</div>
                <div className="fx-m b">
                  <span className="who">MDF Strategy Desk</span>
                  Good question. Opening your email app so it reaches us
                  directly, we reply within a day.
                </div>
              </>
            ) : (
              <>
                <div className="fx-m u">{currentFaq?.q}</div>
                <div className="fx-m b">
                  <span className="who">MDF Strategy Desk</span>
                  {isTyping ? (
                    <span className="fx-dots">
                      <i />
                      <i />
                      <i />
                    </span>
                  ) : (
                    <span>{displayedAnswer}</span>
                  )}
                  {!isTyping && currentFaq?.tags && (
                    <div className="tg on">
                      {currentFaq.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          <div className="fx-rel" id="fxr">
            {!userSubmittedQ &&
              relatedIndices.map((relIdx, n) => (
                <button
                  key={relIdx}
                  type="button"
                  data-i={relIdx}
                  style={{ animationDelay: `${n * 0.08}s` }}
                  onClick={() => handleSelect(relIdx, true)}
                >
                  {FAQS_DATA[relIdx].q}
                </button>
              ))}
          </div>

          <form className="fx-ask" id="fxa" onSubmit={handleAskSubmit}>
            <input
              id="fxq"
              placeholder="Ask your own question..."
              aria-label="Ask your own question"
              value={customQuestion}
              onChange={(e) => setCustomQuestion(e.target.value)}
            />
            <button type="submit">
              <span>Send</span> &#8599;
            </button>
          </form>
        </div>
      </div>
    </section>
    </div>
  );
}

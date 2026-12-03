"use client";

import React from "react";
import Link from "next/link";
import Reveal from "./Reveal";
import { ROUTES } from "@/lib/routes";

interface PricingTier {
  id: string;
  badge: string;
  badgeType: "starter" | "popular" | "complete";
  title: string;
  originalPrice: string;
  price: string;
  description: string;
  features: string[];
  buttonText: string;
  isPopular?: boolean;
  bookQuery: string;
}

const TIERS: PricingTier[] = [
  {
    id: "design-only",
    badge: "STARTER",
    badgeType: "starter",
    title: "Design Only",
    originalPrice: "$1,997",
    price: "$1,497",
    description:
      "Perfect if you want the strategy and visual funnel assets, but not the full copy + implementation.",
    features: [
      "Market Research & Offer Positioning",
      "Funnel Strategy & Structure",
      "Premium Conversion Design",
      "Custom Graphics + Brand Visuals",
      "Mobile-Optimized Layouts",
    ],
    buttonText: "START WITH DESIGN",
    bookQuery: "design-only",
  },
  {
    id: "design-copy-build",
    badge: "MOST POPULAR",
    badgeType: "popular",
    title: "Design + Copy Build",
    originalPrice: "$3,497",
    price: "$2,497",
    description:
      "Our most recommended package for a launch-ready AC Funnel with both messaging and design handled for you.",
    features: [
      "Front-End Sales Page + Long-Form Copy",
      "Checkout Page + Order Bump Copy",
      "OTO Pages + VSL Copy",
      "Backend Booking Page + VSL Copy",
      "Thank You Page + Call Show-Up Script",
      "Premium Custom Graphics + Brand Visuals",
      "Mobile-Optimized Conversion Design",
    ],
    buttonText: "GET YOUR AC FUNNEL NOW",
    isPopular: true,
    bookQuery: "design-copy-build",
  },
  {
    id: "full-funnel-suite",
    badge: "COMPLETE",
    badgeType: "complete",
    title: "Full AC Funnel Suite",
    originalPrice: "$6,997",
    price: "$4,997",
    description:
      "The complete done-for-you package with full build, systems, integrations, and post-launch support.",
    features: [
      "Everything in Design + Copy Build",
      "Full Tech Setup + Integrations",
      "Membership Area Setup + Organization",
      "Follow-Up Email Sequences",
      "30 Days of Post-Launch Support",
    ],
    buttonText: "APPLY FOR FULL FUNNEL SUITE",
    bookQuery: "full-funnel-suite",
  },
];

export default function UFPricing() {
  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-white py-[12vh] sm:py-[16vh] text-[#070B1E]"
    >
      <div className="relative mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
        {/* 3 Pricing Cards Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8 items-stretch">
          {TIERS.map((tier, idx) => {
            const isPop = tier.isPopular;

            if (isPop) {
              return (
                <Reveal as="div" key={tier.id} delay={idx * 100} className="h-full flex flex-col -mx-5 -mb-9 !px-5 pb-9">
                  {/* Highlighted plan: solid cobalt card */}
                  <div className="relative flex flex-col flex-1 rounded-[28px] bg-[#1254EC] shadow-[0_2px_4px_rgba(15,23,42,0.06),0_8px_20px_rgba(18,84,236,0.22)] transition-all duration-500 hover:shadow-[0_2px_4px_rgba(15,23,42,0.08),0_10px_24px_rgba(18,84,236,0.30)]">
                    <div className="relative flex h-full flex-col justify-between rounded-[28px] p-7 sm:p-9 overflow-hidden flex-1">

                      {/* Content Stack */}
                      <div className="relative flex-1 flex flex-col">
                        {/* Badge */}
                        <div className="flex justify-center">
                          <div className="inline-flex items-center justify-center rounded-full bg-white px-6 py-1.5">
                            <span className="font-sans text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#1254EC]">
                              {tier.badge}
                            </span>
                          </div>
                        </div>

                        {/* Title */}
                        <h3 className="mt-6 text-center font-sans text-[26px] sm:text-[28px] font-bold tracking-tight text-white">
                          {tier.title}
                        </h3>

                        {/* Pricing */}
                        <div className="mt-3 flex flex-col items-center justify-center">
                          <span className="font-sans text-[17px] sm:text-[18px] font-semibold tracking-tight text-blue-100 line-through">
                            {tier.originalPrice}
                          </span>
                          <span className="mt-1 font-sans text-[52px] sm:text-[58px] font-black tracking-tight leading-none text-white">
                            {tier.price}
                          </span>
                        </div>

                        {/* Description */}
                        <p className="mx-auto mt-5 max-w-[290px] text-center font-sans text-[14px] leading-[1.62] text-blue-50 font-normal">
                          {tier.description}
                        </p>

                        {/* Feature Bullets */}
                        <ul className="mt-8 sm:mt-9 space-y-4 flex-1">
                          {tier.features.map((feature, fIdx) => (
                            <li key={fIdx} className="flex items-start gap-3.5 text-left">
                              <div className="mt-0.5 flex h-[21px] w-[21px] shrink-0 items-center justify-center rounded-full bg-white">
                                <svg
                                  className="h-3 w-3 text-[#1254EC]"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                  strokeWidth={3}
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M4.5 12.75l6 6 9-13.5"
                                  />
                                </svg>
                              </div>
                              <span className="font-sans text-[14px] sm:text-[14.5px] font-medium leading-snug text-white">
                                {feature}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* CTA Button Pinned to Bottom */}
                      <div className="mt-10 sm:mt-11 pt-2">
                        <Link
                          href={`${ROUTES.book}?tier=${tier.bookQuery}`}
                          className="block w-full rounded-2xl py-4 text-center font-sans text-[13px] font-bold uppercase tracking-[0.14em] text-[#1254EC] bg-white shadow-[0_4px_14px_rgba(7,11,30,0.15)] hover:bg-[#EEF4FF] hover:text-[#0B3BB3] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1254EC] transition-all duration-300 hover:scale-[1.01]"
                        >
                          {tier.buttonText}
                        </Link>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            }

            return (
              <Reveal as="div" key={tier.id} delay={idx * 100} className="h-full flex flex-col -mx-5 -mb-9 !px-5 pb-9">
                <div className="relative flex h-full flex-col justify-between rounded-[28px] border border-[#E2E8F0] bg-white p-7 sm:p-9 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_rgba(15,23,42,0.06)] transition-all duration-500 hover:border-[#1254EC40] hover:shadow-[0_2px_4px_rgba(15,23,42,0.05),0_10px_24px_rgba(15,23,42,0.09)] flex-1">
                  {/* Content Stack */}
                  <div className="flex-1 flex flex-col">
                    {/* Badge */}
                    <div className="flex justify-center">
                      <div className="inline-flex items-center justify-center rounded-full bg-[#EEF4FF] px-6 py-1.5">
                        <span className="font-sans text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#1254EC]">
                          {tier.badge}
                        </span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="mt-6 text-center font-sans text-[26px] sm:text-[28px] font-bold tracking-tight text-[#070B1E]">
                      {tier.title}
                    </h3>

                    {/* Pricing */}
                    <div className="mt-3 flex flex-col items-center justify-center">
                      <span className="font-sans text-[17px] sm:text-[18px] font-semibold tracking-tight text-[#64748b] line-through">
                        {tier.originalPrice}
                      </span>
                      <span className="mt-1 font-sans text-[52px] sm:text-[58px] font-black tracking-tight leading-none text-[#070B1E]">
                        {tier.price}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="mx-auto mt-5 max-w-[290px] text-center font-sans text-[14px] leading-[1.62] text-slate-600 font-normal">
                      {tier.description}
                    </p>

                    {/* Feature Bullets */}
                    <ul className="mt-8 sm:mt-9 space-y-4 flex-1">
                      {tier.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-3.5 text-left">
                          <div className="mt-0.5 flex h-[21px] w-[21px] shrink-0 items-center justify-center rounded-full bg-[#EEF4FF]">
                            <svg
                              className="h-3 w-3 text-[#1254EC]"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={3}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M4.5 12.75l6 6 9-13.5"
                              />
                            </svg>
                          </div>
                          <span className="font-sans text-[14px] sm:text-[14.5px] font-medium leading-snug text-slate-700">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Button Pinned to Bottom */}
                  <div className="mt-10 sm:mt-11 pt-2">
                    <Link
                      href={`${ROUTES.book}?tier=${tier.bookQuery}`}
                      className="block w-full rounded-2xl py-4 text-center font-sans text-[13px] font-bold uppercase tracking-[0.14em] text-[#070B1E] bg-white border border-[#E2E8F0] hover:border-[#1254EC] hover:text-[#1254EC] hover:bg-[#F8FAFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1254EC] focus-visible:ring-offset-2 transition-all duration-300 hover:scale-[1.01]"
                    >
                      {tier.buttonText}
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

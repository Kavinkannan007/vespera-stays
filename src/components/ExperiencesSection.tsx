"use client";

import React, { useState } from "react";
import { ArrowUpRight, Clock } from "lucide-react";
import { EXPERIENCES, EXPERIENCE_STATS } from "@/data/hotelData";

export default function ExperiencesSection() {
  const [activeId, setActiveId] = useState(EXPERIENCES[0].id);
  const activeExperience =
    EXPERIENCES.find((exp) => exp.id === activeId) ?? EXPERIENCES[0];

  return (
    <section
      id="experiences"
      aria-labelledby="experiences-heading"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#F2EFE9]/70 border-y border-[#E2DDD5] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Editorial Intro + Interactive Experience List */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#A68A64] font-semibold mb-2.5">
                Experiences &amp; Wellness
              </p>
              <h2
                id="experiences-heading"
                className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-tight text-[#1A2024] leading-[1.12]"
              >
                Unhurried rituals from sunrise thermal baths to rooftop dusk
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#5E666B] leading-relaxed">
                Designed around restorative pace and coastal craft, every stay
                unlocks private access to our subterranean mineral pools,
                hearth-fired dining, and quiet reading salon.
              </p>
            </div>

            {/* 3 Minimal Stat Callouts */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 py-5 border-y border-[#E2DDD5]">
              {EXPERIENCE_STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#1A2024]">
                    {stat.value}
                  </p>
                  <p className="text-xs text-[#5E666B] mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Interactive Experience Selector */}
            <div className="space-y-2.5" role="list">
              {EXPERIENCES.map((item) => {
                const isActive = item.id === activeExperience.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    className={`w-full text-left p-4 sm:p-5 rounded-xl border transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A4C] ${
                      isActive
                        ? "bg-[#FAF9F6] border-[#1E3A4C] shadow-sm"
                        : "bg-transparent border-[#E2DDD5] hover:bg-[#FAF9F6]/60 hover:border-[#A68A64]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[11px] uppercase tracking-[0.16em] text-[#A68A64] font-semibold">
                          {item.subtitle}
                        </span>
                        <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1A2024] mt-0.5">
                          {item.title}
                        </h3>
                      </div>
                      <ArrowUpRight
                        className={`w-4 h-4 shrink-0 mt-1 transition-transform duration-300 ${
                          isActive
                            ? "text-[#1E3A4C] translate-x-0.5 -translate-y-0.5"
                            : "text-[#5E666B]"
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-xs sm:text-sm text-[#5E666B] leading-relaxed mt-2">
                      {item.description}
                    </p>
                    <p className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#4A6B5D] mt-2.5">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      {item.hours}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Asymmetric Featured Editorial Frame */}
          <div className="lg:col-span-6 space-y-5">
            <div className="relative rounded-2xl overflow-hidden border border-[#E2DDD5] bg-[#1A2024] aspect-[4/4.6] shadow-lg">
              <img
                src={activeExperience.image}
                alt={activeExperience.title}
                className="w-full h-full object-cover transition-all duration-500 ease-out"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#1A2024]/80 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 text-[#FAF9F6]">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#E2DDD5] font-semibold mb-1.5">
                  {activeExperience.subtitle}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-medium">
                  {activeExperience.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#E2DDD5] mt-2 max-w-md leading-relaxed">
                  {activeExperience.description}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between px-5 py-4 rounded-xl bg-[#FAF9F6] border border-[#E2DDD5] text-xs sm:text-sm">
              <span className="text-[#5E666B]">
                Prefer a private concierge itinerary before arrival?
              </span>
              <a
                href="#inquiry"
                className="font-medium text-[#1E3A4C] hover:underline underline-offset-4 shrink-0 ml-3"
              >
                Ask Concierge
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import React from "react";
import { CalendarCheck, ConciergeBell, ShieldCheck } from "lucide-react";
import { HOSPITALITY_PILLARS, Pillar } from "@/data/hotelData";

function PillarIcon({ icon }: { icon: Pillar["icon"] }) {
  switch (icon) {
    case "calendar-check":
      return <CalendarCheck className="w-5 h-5 text-[#A68A64]" aria-hidden="true" />;
    case "concierge":
      return <ConciergeBell className="w-5 h-5 text-[#A68A64]" aria-hidden="true" />;
    case "shield-check":
      return <ShieldCheck className="w-5 h-5 text-[#A68A64]" aria-hidden="true" />;
  }
}

export default function PillarsStrip() {
  return (
    <section
      aria-label="Hospitality pillars"
      className="border-y border-[#E2DDD5] bg-[#F2EFE9]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 md:divide-x md:divide-[#E2DDD5]">
          {HOSPITALITY_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="flex items-start gap-4 md:px-8 first:md:pl-0 last:md:pr-0"
            >
              <div className="w-10 h-10 rounded-xl bg-[#FAF9F6] border border-[#E2DDD5] flex items-center justify-center shrink-0 mt-0.5">
                <PillarIcon icon={pillar.icon} />
              </div>
              <div>
                <h2 className="font-serif text-xl font-semibold text-[#1A2024] mb-1">
                  {pillar.title}
                </h2>
                <p className="text-sm text-[#5E666B] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useEffect, useRef, useState } from "react";
import { Calendar, ChevronDown, Minus, Plus, Search, Users } from "lucide-react";
import { BRAND_INFO } from "@/data/hotelData";
import {
  SearchCriteria,
  addDaysISO,
  calculateNights,
  formatDisplayDate,
} from "@/lib/bookingUtils";

interface HeroSectionProps {
  criteria: SearchCriteria;
  minDate: string;
  onChangeCriteria: (next: SearchCriteria) => void;
  onCheckAvailability: () => void;
}

export default function HeroSection({
  criteria,
  minDate,
  onChangeCriteria,
  onCheckAvailability,
}: HeroSectionProps) {
  const [guestPopoverOpen, setGuestPopoverOpen] = useState(false);
  const [dateError, setDateError] = useState<string | null>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  const nights = calculateNights(criteria.checkIn, criteria.checkOut);
  const totalGuests = criteria.adults + criteria.children;

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(e.target as Node)
      ) {
        setGuestPopoverOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setGuestPopoverOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleCheckInChange = (nextCheckIn: string) => {
    if (!nextCheckIn) return;
    setDateError(null);
    let nextCheckOut = criteria.checkOut;
    if (nextCheckOut <= nextCheckIn) {
      nextCheckOut = addDaysISO(nextCheckIn, 2);
    }
    onChangeCriteria({
      ...criteria,
      checkIn: nextCheckIn,
      checkOut: nextCheckOut,
    });
  };

  const handleCheckOutChange = (nextCheckOut: string) => {
    if (!nextCheckOut) return;
    if (nextCheckOut <= criteria.checkIn) {
      setDateError("Check-out must be at least 1 night after check-in.");
      return;
    }
    setDateError(null);
    onChangeCriteria({
      ...criteria,
      checkOut: nextCheckOut,
    });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (criteria.checkOut <= criteria.checkIn) {
      setDateError("Please choose a check-out date after check-in.");
      return;
    }
    setGuestPopoverOpen(false);
    setDateError(null);
    onCheckAvailability();
  };

  return (
    <section
      aria-label="Vespera Stays introduction and availability search"
      className="relative pt-4 pb-16 sm:pt-6 sm:pb-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Framed Editorial Hero Image */}
        <div className="relative rounded-2xl overflow-hidden border border-[#E2DDD5] bg-[#1A2024] min-h-[460px] sm:min-h-[540px] lg:min-h-[600px] flex items-end">
          <img
            src={BRAND_INFO.heroImage}
            alt="Sunlit limestone courtyard and architectural lounge at Vespera Stays"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          {/* Subtle editorial scrim for WCAG AA text legibility */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#1A2024]/85 via-[#1A2024]/35 to-[#1A2024]/15"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full px-6 sm:px-10 lg:px-14 pt-16 pb-20 sm:pb-28 max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#E2DDD5] font-medium mb-4">
              <span className="w-6 h-[1px] bg-[#A68A64]" aria-hidden="true" />
              {BRAND_INFO.heroEyebrow}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#FAF9F6] leading-[1.08] mb-4">
              {BRAND_INFO.heroHeadline}
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-[#E2DDD5] leading-relaxed max-w-xl">
              {BRAND_INFO.heroSubtext}
            </p>
          </div>
        </div>

        {/* Floating Interactive Availability Bar */}
        <div className="relative z-20 -mt-12 sm:-mt-14 mx-auto max-w-5xl px-2 sm:px-4">
          <form
            onSubmit={handleSearchSubmit}
            className="bg-[#FAF9F6] border border-[#E2DDD5] rounded-2xl shadow-[0_18px_45px_-15px_rgba(26,32,36,0.14)] p-4 sm:p-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-4 items-center">
              {/* Check-in */}
              <div className="lg:col-span-3 flex flex-col gap-1 px-3 py-2 rounded-xl bg-[#F2EFE9]/70 border border-[#E2DDD5] focus-within:border-[#1E3A4C] transition-colors">
                <label
                  htmlFor="hero-checkin"
                  className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#5E666B] flex items-center gap-1.5"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#A68A64]" aria-hidden="true" />
                  Check-in
                </label>
                <input
                  id="hero-checkin"
                  type="date"
                  min={minDate}
                  value={criteria.checkIn}
                  onChange={(e) => handleCheckInChange(e.target.value)}
                  className="bg-transparent text-sm font-medium text-[#1A2024] focus:outline-none w-full"
                />
              </div>

              {/* Check-out */}
              <div className="lg:col-span-3 flex flex-col gap-1 px-3 py-2 rounded-xl bg-[#F2EFE9]/70 border border-[#E2DDD5] focus-within:border-[#1E3A4C] transition-colors">
                <label
                  htmlFor="hero-checkout"
                  className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#5E666B] flex items-center gap-1.5"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#A68A64]" aria-hidden="true" />
                  Check-out
                </label>
                <input
                  id="hero-checkout"
                  type="date"
                  min={addDaysISO(criteria.checkIn, 1)}
                  value={criteria.checkOut}
                  onChange={(e) => handleCheckOutChange(e.target.value)}
                  className="bg-transparent text-sm font-medium text-[#1A2024] focus:outline-none w-full"
                />
              </div>

              {/* Guests Selector */}
              <div className="lg:col-span-3 relative" ref={popoverRef}>
                <button
                  type="button"
                  onClick={() => setGuestPopoverOpen((open) => !open)}
                  aria-expanded={guestPopoverOpen}
                  aria-haspopup="true"
                  className="w-full text-left flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#F2EFE9]/70 border border-[#E2DDD5] hover:border-[#A68A64] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A4C] transition-colors"
                >
                  <div className="flex flex-col gap-1">
                    <span className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#5E666B] flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-[#A68A64]" aria-hidden="true" />
                      Guests
                    </span>
                    <span className="text-sm font-medium text-[#1A2024]">
                      {criteria.adults} {criteria.adults === 1 ? "Adult" : "Adults"}
                      {criteria.children > 0
                        ? `, ${criteria.children} ${
                            criteria.children === 1 ? "Child" : "Children"
                          }`
                        : ""}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-[#5E666B] transition-transform duration-200 ${
                      guestPopoverOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {/* Guests Stepper Popover */}
                {guestPopoverOpen && (
                  <div
                    role="dialog"
                    aria-label="Select guests"
                    className="absolute left-0 right-0 sm:w-72 mt-2 p-4 rounded-xl bg-[#FAF9F6] border border-[#E2DDD5] shadow-xl z-30 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-[#1A2024]">Adults</p>
                        <p className="text-xs text-[#5E666B]">Ages 13 or above</p>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() =>
                            onChangeCriteria({
                              ...criteria,
                              adults: Math.max(1, criteria.adults - 1),
                            })
                          }
                          disabled={criteria.adults <= 1}
                          aria-label="Decrease adults"
                          className="w-8 h-8 rounded-full border border-[#E2DDD5] flex items-center justify-center text-[#1A2024] hover:bg-[#F2EFE9] disabled:opacity-40 transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-5 text-center text-sm font-semibold">
                          {criteria.adults}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onChangeCriteria({
                              ...criteria,
                              adults: Math.min(6, criteria.adults + 1),
                            })
                          }
                          disabled={criteria.adults >= 6}
                          aria-label="Increase adults"
                          className="w-8 h-8 rounded-full border border-[#E2DDD5] flex items-center justify-center text-[#1A2024] hover:bg-[#F2EFE9] disabled:opacity-40 transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#E2DDD5]">
                      <div>
                        <p className="text-sm font-medium text-[#1A2024]">Children</p>
                        <p className="text-xs text-[#5E666B]">Ages 0–12</p>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() =>
                            onChangeCriteria({
                              ...criteria,
                              children: Math.max(0, criteria.children - 1),
                            })
                          }
                          disabled={criteria.children <= 0}
                          aria-label="Decrease children"
                          className="w-8 h-8 rounded-full border border-[#E2DDD5] flex items-center justify-center text-[#1A2024] hover:bg-[#F2EFE9] disabled:opacity-40 transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-5 text-center text-sm font-semibold">
                          {criteria.children}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onChangeCriteria({
                              ...criteria,
                              children: Math.min(4, criteria.children + 1),
                            })
                          }
                          disabled={criteria.children >= 4}
                          aria-label="Increase children"
                          className="w-8 h-8 rounded-full border border-[#E2DDD5] flex items-center justify-center text-[#1A2024] hover:bg-[#F2EFE9] disabled:opacity-40 transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setGuestPopoverOpen(false)}
                      className="w-full py-2 rounded-full bg-[#1E3A4C] text-white text-xs font-medium hover:bg-[#152A37] transition-colors"
                    >
                      Apply ({totalGuests} {totalGuests === 1 ? "Guest" : "Guests"})
                    </button>
                  </div>
                )}
              </div>

              {/* CTA Button */}
              <div className="lg:col-span-3">
                <button
                  type="submit"
                  className="w-full h-full min-h-[54px] px-6 py-3 rounded-full bg-[#1E3A4C] hover:bg-[#152A37] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-all duration-300 ease-out shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A4C] focus-visible:ring-offset-2"
                >
                  <Search className="w-4 h-4" aria-hidden="true" />
                  <span>Check Availability</span>
                </button>
              </div>
            </div>

            {/* Subtle stay summary + validation line */}
            <div className="mt-3 pt-2.5 border-t border-[#E2DDD5]/70 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5E666B]">
              {dateError ? (
                <p role="alert" className="text-red-700 font-medium">
                  {dateError}
                </p>
              ) : (
                <p>
                  Showing stays for{" "}
                  <span className="text-[#1A2024] font-medium">
                    {nights} {nights === 1 ? "night" : "nights"}
                  </span>{" "}
                  ({formatDisplayDate(criteria.checkIn)} –{" "}
                  {formatDisplayDate(criteria.checkOut)}) ·{" "}
                  <span className="text-[#1A2024] font-medium">
                    {totalGuests} {totalGuests === 1 ? "guest" : "guests"}
                  </span>
                </p>
              )}
              <span className="inline-flex items-center gap-1.5 text-[#4A6B5D] font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4A6B5D]" aria-hidden="true" />
                Best Direct Rate Guaranteed
              </span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

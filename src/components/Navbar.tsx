"use client";

import React, { useState } from "react";
import { CalendarCheck, Menu, X } from "lucide-react";
import { BRAND_INFO, Room } from "@/data/hotelData";
import { ConfirmedReservation } from "@/lib/bookingUtils";

interface NavbarProps {
  selectedRoom: Room | null;
  confirmedReservation: ConfirmedReservation | null;
  onOpenDrawer: () => void;
}

const NAV_LINKS = [
  { label: "Rooms", href: "#rooms" },
  { label: "Experiences", href: "#experiences" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Location", href: "#location" },
];

export default function Navbar({
  selectedRoom,
  confirmedReservation,
  onOpenDrawer,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const reservationLabel = selectedRoom
    ? `My Reservation · ${selectedRoom.name.split(" ")[0]}`
    : confirmedReservation
      ? `Confirmed · ${confirmedReservation.reference}`
      : "My Reservation";

  const hasActiveStatus = Boolean(selectedRoom || confirmedReservation);

  return (
    <div id="top" className="sticky top-0 z-40">
      {/* Main Sticky Minimalist Navbar */}
      <header className="bg-[#FAF9F6]/92 backdrop-blur-md border-b border-[#E2DDD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          {/* Left: Brand Wordmark */}
          <a
            href="#top"
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A4C] rounded-lg py-1"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#1E3A4C] text-[#FAF9F6] font-serif text-sm tracking-wider font-semibold border border-[#A68A64]/40 transition-transform duration-300 group-hover:scale-105">
              {BRAND_INFO.shortMonogram}
            </span>
            <span className="font-serif text-xl sm:text-2xl tracking-tight text-[#1A2024] font-semibold">
              {BRAND_INFO.name}
            </span>
          </a>

          {/* Center: Desktop Anchor Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#5E666B] hover:text-[#1A2024] transition-colors duration-200 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#A68A64] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: My Reservation CTA & Mobile Hamburger */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenDrawer}
              className={`inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A4C] focus-visible:ring-offset-2 ${
                hasActiveStatus
                  ? "bg-[#1E3A4C] text-white hover:bg-[#152A37] shadow-sm"
                  : "bg-[#F2EFE9] text-[#1A2024] border border-[#E2DDD5] hover:border-[#A68A64] hover:bg-[#EAE5DC]"
              }`}
            >
              <CalendarCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate max-w-[160px] sm:max-w-[210px]">
                {reservationLabel}
              </span>
              {hasActiveStatus && (
                <span
                  className="w-2 h-2 rounded-full bg-[#4A6B5D] ring-2 ring-white/80 shrink-0"
                  aria-label="Active reservation status"
                />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="md:hidden p-2 rounded-full border border-[#E2DDD5] bg-[#F2EFE9] text-[#1A2024] hover:bg-[#E2DDD5]/60 transition-colors duration-200"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Slide-Down Drawer Navigation */}
        <div
          id="mobile-navigation"
          className={`md:hidden overflow-hidden transition-all duration-300 ease-out border-t border-[#E2DDD5] bg-[#FAF9F6] ${
            mobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 border-t-0"
          }`}
        >
          <nav
            aria-label="Mobile navigation"
            className="px-4 py-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-xl text-sm font-medium text-[#1A2024] hover:bg-[#F2EFE9] transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 mt-2 border-t border-[#E2DDD5] flex items-center justify-between px-3 text-xs text-[#5E666B]">
              <span>Check-in {BRAND_INFO.checkInTime}</span>
              <a
                href={BRAND_INFO.phoneHref}
                className="text-[#1E3A4C] font-medium hover:underline"
              >
                {BRAND_INFO.phone}
              </a>
            </div>
          </nav>
        </div>
      </header>
    </div>
  );
}

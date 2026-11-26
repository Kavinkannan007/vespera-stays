"use client";

import React, { useState } from "react";
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { BRAND_INFO } from "@/data/hotelData";

export default function FooterSection() {
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterError, setNewsletterError] = useState<string | null>(null);
  const [newsletterConfirmed, setNewsletterConfirmed] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_INFO.address);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2400);
    } catch {
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2400);
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim());
    if (!valid) {
      setNewsletterError("Please enter a valid email address.");
      return;
    }
    setNewsletterError(null);
    setNewsletterConfirmed(true);
    setNewsletterEmail("");
  };

  return (
    <footer
      id="location"
      className="bg-[#1A2024] text-[#FAF9F6] pt-16 sm:pt-20 pb-24 md:pb-12 px-4 sm:px-6 lg:px-8 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto space-y-14">
        {/* Location & Policies + Newsletter Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Location & Policies Card */}
          <div className="lg:col-span-7 rounded-2xl bg-white/[0.04] border border-white/10 p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#A68A64] font-semibold mb-1.5">
                  Location &amp; Arrival Policies
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#FAF9F6]">
                  Visit {BRAND_INFO.name}
                </h2>
              </div>
              <a
                href={BRAND_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E3A4C] hover:bg-[#152A37] text-white text-xs sm:text-sm font-medium transition-colors self-start sm:self-auto"
              >
                Open in Google Maps
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              {/* Address + Copy Toast */}
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.14em] text-[#E2DDD5]/70 font-semibold flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#A68A64]" aria-hidden="true" />
                  Property Address
                </p>
                <p className="text-[#FAF9F6] font-medium leading-relaxed">
                  {BRAND_INFO.address}
                </p>
                <p className="text-xs text-[#E2DDD5]/70">
                  {BRAND_INFO.neighborhood}
                </p>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="mt-1 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/15 text-xs font-medium text-[#FAF9F6] transition-colors"
                >
                  {copiedAddress ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#4A6B5D]" aria-hidden="true" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#A68A64]" aria-hidden="true" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>

              {/* Check-in/out & Front Desk */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-[0.14em] text-[#E2DDD5]/70 font-semibold flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#A68A64]" aria-hidden="true" />
                    Check-in / Check-out
                  </p>
                  <p className="text-[#FAF9F6] font-medium">
                    {BRAND_INFO.checkInTime} / {BRAND_INFO.checkOutTime}
                  </p>
                  <p className="text-xs text-[#E2DDD5]/70">
                    Luggage storage &amp; spa access prior to check-in
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-[0.14em] text-[#E2DDD5]/70 font-semibold flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#A68A64]" aria-hidden="true" />
                    24/7 Front Desk
                  </p>
                  <a
                    href={BRAND_INFO.phoneHref}
                    className="inline-block text-[#FAF9F6] font-medium hover:text-[#A68A64] transition-colors"
                  >
                    {BRAND_INFO.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Newsletter Card */}
          <div className="lg:col-span-5 rounded-2xl bg-white/[0.04] border border-white/10 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#A68A64] font-semibold mb-1.5">
                Seasonal Dispatch
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#FAF9F6]">
                Receive seasonal rates &amp; private offers
              </h3>
              <p className="text-sm text-[#E2DDD5]/80 mt-2 leading-relaxed">
                Occasional notes on coastal harvest dinners, extended-stay
                retreats, and quiet off-season suites.
              </p>
            </div>

            {newsletterConfirmed ? (
              <div
                role="status"
                className="p-4 rounded-xl bg-[#4A6B5D]/25 border border-[#4A6B5D]/60 flex items-center gap-3 text-sm text-[#FAF9F6]"
              >
                <Check className="w-5 h-5 text-[#A68A64] shrink-0" aria-hidden="true" />
                <span>
                  Subscribed. Seasonal invitations will arrive from{" "}
                  {BRAND_INFO.email}.
                </span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="space-y-2.5" noValidate>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address for seasonal rates
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => {
                      setNewsletterEmail(e.target.value);
                      if (newsletterError) setNewsletterError(null);
                    }}
                    placeholder="you@domain.com"
                    className="flex-1 px-4 py-2.5 rounded-full bg-white/10 border border-white/15 text-sm text-[#FAF9F6] placeholder:text-[#E2DDD5]/50 focus:outline-none focus:border-[#A68A64]"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-full bg-[#A68A64] hover:bg-[#937854] text-[#1A2024] font-semibold text-xs sm:text-sm transition-colors shrink-0"
                  >
                    Subscribe
                  </button>
                </div>
                {newsletterError && (
                  <p className="text-xs text-amber-300 pl-2">{newsletterError}</p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Bottom Footer Row */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-xs text-[#E2DDD5]/75">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#1E3A4C] text-[#FAF9F6] font-serif text-xs font-semibold border border-[#A68A64]/40">
              {BRAND_INFO.shortMonogram}
            </span>
            <div>
              <span className="font-serif text-base text-[#FAF9F6] font-medium">
                {BRAND_INFO.name}
              </span>
              <span className="mx-2 text-white/25">·</span>
              <span>
                © {BRAND_INFO.copyrightYear} {BRAND_INFO.name}. All rights
                reserved.
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href="#rooms" className="hover:text-white transition-colors">
              Rooms
            </a>
            <a href="#experiences" className="hover:text-white transition-colors">
              Experiences
            </a>
            <a href="#gallery" className="hover:text-white transition-colors">
              Gallery
            </a>
            <a href="#reviews" className="hover:text-white transition-colors">
              Reviews
            </a>
            <a href="#inquiry" className="hover:text-white transition-colors">
              Concierge
            </a>
            <a
              href={`mailto:${BRAND_INFO.email}`}
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              Email Desk
            </a>
          </div>

          <p className="text-[#E2DDD5]/60">
            Mahabalipuram · East Coast Road, Tamil Nadu
          </p>
        </div>
      </div>
    </footer>
  );
}

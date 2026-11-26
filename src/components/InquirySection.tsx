"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, Send, Users } from "lucide-react";

type InquiryTab = "group" | "concierge";

interface GroupFormState {
  dates: string;
  roomCount: string;
  eventType: string;
  email: string;
}

interface ConciergeFormState {
  name: string;
  email: string;
  message: string;
}

export default function InquirySection() {
  const [activeTab, setActiveTab] = useState<InquiryTab>("group");

  const [groupForm, setGroupForm] = useState<GroupFormState>({
    dates: "",
    roomCount: "6–10 Rooms",
    eventType: "Executive Offsite / Retreat",
    email: "",
  });
  const [groupErrors, setGroupErrors] = useState<Partial<GroupFormState>>({});
  const [groupSubmitted, setGroupSubmitted] = useState(false);

  const [conciergeForm, setConciergeForm] = useState<ConciergeFormState>({
    name: "",
    email: "",
    message: "",
  });
  const [conciergeErrors, setConciergeErrors] = useState<Partial<ConciergeFormState>>({});
  const [conciergeSubmitted, setConciergeSubmitted] = useState(false);

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleGroupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<GroupFormState> = {};
    if (!groupForm.dates.trim()) {
      nextErrors.dates = "Please indicate your preferred dates or month.";
    }
    if (!groupForm.roomCount.trim()) {
      nextErrors.roomCount = "Please specify estimated room count.";
    }
    if (!emailPattern.test(groupForm.email.trim())) {
      nextErrors.email = "Please enter a valid work or personal email.";
    }
    setGroupErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setGroupSubmitted(true);
    }
  };

  const handleConciergeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<ConciergeFormState> = {};
    if (!conciergeForm.name.trim() || conciergeForm.name.trim().length < 2) {
      nextErrors.name = "Please enter your name.";
    }
    if (!emailPattern.test(conciergeForm.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!conciergeForm.message.trim() || conciergeForm.message.trim().length < 10) {
      nextErrors.message = "Please include a brief note (at least 10 characters).";
    }
    setConciergeErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setConciergeSubmitted(true);
    }
  };

  return (
    <section
      id="inquiry"
      aria-labelledby="inquiry-heading"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 scroll-mt-20"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs uppercase tracking-[0.22em] text-[#A68A64] font-semibold mb-2.5">
            Tailored Planning
          </p>
          <h2
            id="inquiry-heading"
            className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-tight text-[#1A2024]"
          >
            Group Stays &amp; Concierge Desk
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5E666B]">
            Planning a private coastal buyout, leadership retreat, or bespoke
            arrival request? Reach our on-site team directly.
          </p>
        </div>

        <div className="rounded-2xl bg-[#F2EFE9] border border-[#E2DDD5] p-6 sm:p-8 lg:p-10">
          {/* Tab Switcher */}
          <div
            role="tablist"
            aria-label="Inquiry type"
            className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-1.5 rounded-full bg-[#FAF9F6] border border-[#E2DDD5] mb-8"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "group"}
              onClick={() => setActiveTab("group")}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 transition-all duration-300 ${
                activeTab === "group"
                  ? "bg-[#1E3A4C] text-white shadow-sm"
                  : "text-[#5E666B] hover:text-[#1A2024]"
              }`}
            >
              <Users className="w-4 h-4" aria-hidden="true" />
              Group &amp; Retreat Bookings
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "concierge"}
              onClick={() => setActiveTab("concierge")}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 transition-all duration-300 ${
                activeTab === "concierge"
                  ? "bg-[#1E3A4C] text-white shadow-sm"
                  : "text-[#5E666B] hover:text-[#1A2024]"
              }`}
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              Concierge Question
            </button>
          </div>

          {/* Tab 1: Group & Retreat Bookings */}
          {activeTab === "group" ? (
            groupSubmitted ? (
              <div className="p-8 rounded-xl bg-[#FAF9F6] border border-[#4A6B5D]/40 text-center space-y-3">
                <CheckCircle2
                  className="w-10 h-10 text-[#4A6B5D] mx-auto"
                  aria-hidden="true"
                />
                <h3 className="font-serif text-2xl font-semibold text-[#1A2024]">
                  Group Proposal Request Received
                </h3>
                <p className="text-sm text-[#5E666B] max-w-md mx-auto leading-relaxed">
                  Our Private Events Director will send a tailored room block
                  and retreat proposal for{" "}
                  <span className="text-[#1A2024] font-medium">
                    {groupForm.roomCount}
                  </span>{" "}
                  to{" "}
                  <span className="text-[#1A2024] font-medium">
                    {groupForm.email}
                  </span>{" "}
                  within 4 business hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setGroupSubmitted(false);
                    setGroupForm({
                      dates: "",
                      roomCount: "6–10 Rooms",
                      eventType: "Executive Offsite / Retreat",
                      email: "",
                    });
                  }}
                  className="mt-2 px-5 py-2 rounded-full border border-[#E2DDD5] bg-[#F2EFE9] text-xs font-medium text-[#1A2024] hover:border-[#A68A64] transition-colors"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleGroupSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="group-dates"
                      className="block text-xs font-medium text-[#1A2024] mb-1.5"
                    >
                      Preferred Dates *
                    </label>
                    <input
                      id="group-dates"
                      type="text"
                      value={groupForm.dates}
                      onChange={(e) => {
                        setGroupForm({ ...groupForm, dates: e.target.value });
                        if (groupErrors.dates)
                          setGroupErrors({ ...groupErrors, dates: undefined });
                      }}
                      placeholder="e.g., May 14–17, 2027 (Flexible)"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FAF9F6] border border-[#E2DDD5] text-sm text-[#1A2024] focus:outline-none focus:border-[#1E3A4C]"
                    />
                    {groupErrors.dates && (
                      <p className="text-xs text-red-700 mt-1">
                        {groupErrors.dates}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="group-room-count"
                      className="block text-xs font-medium text-[#1A2024] mb-1.5"
                    >
                      Estimated Room Count *
                    </label>
                    <select
                      id="group-room-count"
                      value={groupForm.roomCount}
                      onChange={(e) =>
                        setGroupForm({ ...groupForm, roomCount: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FAF9F6] border border-[#E2DDD5] text-sm text-[#1A2024] focus:outline-none focus:border-[#1E3A4C]"
                    >
                      <option value="3–5 Suites">3–5 Suites</option>
                      <option value="6–10 Rooms">6–10 Rooms</option>
                      <option value="11–20 Rooms">11–20 Rooms</option>
                      <option value="Full Property Buyout (28 Keys)">
                        Full Property Buyout (28 Keys)
                      </option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="group-event-type"
                      className="block text-xs font-medium text-[#1A2024] mb-1.5"
                    >
                      Gathering or Event Type
                    </label>
                    <select
                      id="group-event-type"
                      value={groupForm.eventType}
                      onChange={(e) =>
                        setGroupForm({ ...groupForm, eventType: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FAF9F6] border border-[#E2DDD5] text-sm text-[#1A2024] focus:outline-none focus:border-[#1E3A4C]"
                    >
                      <option value="Executive Offsite / Retreat">
                        Executive Offsite / Retreat
                      </option>
                      <option value="Intimate Wedding / Celebration">
                        Intimate Wedding / Celebration
                      </option>
                      <option value="Wellness & Culinary Gathering">
                        Wellness &amp; Culinary Gathering
                      </option>
                      <option value="Family Reunion">Family Reunion</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="group-email"
                      className="block text-xs font-medium text-[#1A2024] mb-1.5"
                    >
                      Contact Email *
                    </label>
                    <input
                      id="group-email"
                      type="email"
                      value={groupForm.email}
                      onChange={(e) => {
                        setGroupForm({ ...groupForm, email: e.target.value });
                        if (groupErrors.email)
                          setGroupErrors({ ...groupErrors, email: undefined });
                      }}
                      placeholder="organizer@company.in"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FAF9F6] border border-[#E2DDD5] text-sm text-[#1A2024] focus:outline-none focus:border-[#1E3A4C]"
                    />
                    {groupErrors.email && (
                      <p className="text-xs text-red-700 mt-1">
                        {groupErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#5E666B]">
                    Includes complimentary private courtyard dining options for
                    groups of 6+ rooms.
                  </p>
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-full bg-[#1E3A4C] hover:bg-[#152A37] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-all duration-300 shrink-0"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    Request Group Proposal
                  </button>
                </div>
              </form>
            )
          ) : /* Tab 2: Concierge Question */
          conciergeSubmitted ? (
            <div className="p-8 rounded-xl bg-[#FAF9F6] border border-[#4A6B5D]/40 text-center space-y-3">
              <CheckCircle2
                className="w-10 h-10 text-[#4A6B5D] mx-auto"
                aria-hidden="true"
              />
              <h3 className="font-serif text-2xl font-semibold text-[#1A2024]">
                Concierge Note Sent
              </h3>
              <p className="text-sm text-[#5E666B] max-w-md mx-auto leading-relaxed">
                Thank you,{" "}
                <span className="text-[#1A2024] font-medium">
                  {conciergeForm.name}
                </span>
                . Our 24/7 concierge team will reply to{" "}
                <span className="text-[#1A2024] font-medium">
                  {conciergeForm.email}
                </span>{" "}
                shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setConciergeSubmitted(false);
                  setConciergeForm({ name: "", email: "", message: "" });
                }}
                className="mt-2 px-5 py-2 rounded-full border border-[#E2DDD5] bg-[#F2EFE9] text-xs font-medium text-[#1A2024] hover:border-[#A68A64] transition-colors"
              >
                Ask Another Question
              </button>
            </div>
          ) : (
            <form onSubmit={handleConciergeSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="concierge-name"
                    className="block text-xs font-medium text-[#1A2024] mb-1.5"
                  >
                    Your Name *
                  </label>
                  <input
                    id="concierge-name"
                    type="text"
                    value={conciergeForm.name}
                    onChange={(e) => {
                      setConciergeForm({ ...conciergeForm, name: e.target.value });
                      if (conciergeErrors.name)
                        setConciergeErrors({ ...conciergeErrors, name: undefined });
                    }}
                    placeholder="Priya Natarajan"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF9F6] border border-[#E2DDD5] text-sm text-[#1A2024] focus:outline-none focus:border-[#1E3A4C]"
                  />
                  {conciergeErrors.name && (
                    <p className="text-xs text-red-700 mt-1">
                      {conciergeErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="concierge-email"
                    className="block text-xs font-medium text-[#1A2024] mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="concierge-email"
                    type="email"
                    value={conciergeForm.email}
                    onChange={(e) => {
                      setConciergeForm({ ...conciergeForm, email: e.target.value });
                      if (conciergeErrors.email)
                        setConciergeErrors({ ...conciergeErrors, email: undefined });
                    }}
                    placeholder="priya@example.in"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF9F6] border border-[#E2DDD5] text-sm text-[#1A2024] focus:outline-none focus:border-[#1E3A4C]"
                  />
                  {conciergeErrors.email && (
                    <p className="text-xs text-red-700 mt-1">
                      {conciergeErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="concierge-message"
                  className="block text-xs font-medium text-[#1A2024] mb-1.5"
                >
                  How Can Our Concierge Assist? *
                </label>
                <textarea
                  id="concierge-message"
                  rows={3}
                  value={conciergeForm.message}
                  onChange={(e) => {
                    setConciergeForm({ ...conciergeForm, message: e.target.value });
                    if (conciergeErrors.message)
                      setConciergeErrors({ ...conciergeErrors, message: undefined });
                  }}
                  placeholder="Ask about early check-in, Shore Temple heritage walks, Chennai airport transfers, or pet-friendly villas..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF9F6] border border-[#E2DDD5] text-sm text-[#1A2024] focus:outline-none focus:border-[#1E3A4C] resize-none"
                />
                {conciergeErrors.message && (
                  <p className="text-xs text-red-700 mt-1">
                    {conciergeErrors.message}
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#5E666B]">
                  Direct desk response in under 2 hours, 7 days a week.
                </p>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-full bg-[#1E3A4C] hover:bg-[#152A37] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-all duration-300 shrink-0"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  Send Concierge Message
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

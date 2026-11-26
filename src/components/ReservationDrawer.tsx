"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { BRAND_INFO, ROOMS, Room, STAY_ADDONS } from "@/data/hotelData";
import {
  ConfirmedReservation,
  GuestFormValues,
  SearchCriteria,
  addDaysISO,
  calculateNights,
  calculateStayPricing,
  formatCurrency,
  formatDisplayDate,
  generateBookingReference,
} from "@/lib/bookingUtils";

interface ReservationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedRoom: Room | null;
  onSelectRoom: (room: Room) => void;
  criteria: SearchCriteria;
  minDate: string;
  onChangeCriteria: (next: SearchCriteria) => void;
  selectedAddOnIds: string[];
  onToggleAddOn: (id: string) => void;
  confirmedReservation: ConfirmedReservation | null;
  onConfirmReservation: (reservation: ConfirmedReservation) => void;
  onResetReservation: () => void;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
}

const INITIAL_FORM: GuestFormValues = {
  fullName: "",
  email: "",
  phone: "",
  specialRequests: "",
};

export default function ReservationDrawer({
  isOpen,
  onClose,
  selectedRoom,
  onSelectRoom,
  criteria,
  minDate,
  onChangeCriteria,
  selectedAddOnIds,
  onToggleAddOn,
  confirmedReservation,
  onConfirmReservation,
  onResetReservation,
}: ReservationDrawerProps) {
  const [guestForm, setGuestForm] = useState<GuestFormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const nights = calculateNights(criteria.checkIn, criteria.checkOut);
  const totalGuests = criteria.adults + criteria.children;

  const pricing = selectedRoom
    ? calculateStayPricing(
        selectedRoom,
        nights,
        selectedAddOnIds,
        STAY_ADDONS,
        BRAND_INFO.taxRate
      )
    : null;

  const handleCheckInChange = (nextCheckIn: string) => {
    if (!nextCheckIn) return;
    let nextCheckOut = criteria.checkOut;
    if (nextCheckOut <= nextCheckIn) {
      nextCheckOut = addDaysISO(nextCheckIn, 1);
    }
    onChangeCriteria({
      ...criteria,
      checkIn: nextCheckIn,
      checkOut: nextCheckOut,
    });
  };

  const handleCheckOutChange = (nextCheckOut: string) => {
    if (!nextCheckOut || nextCheckOut <= criteria.checkIn) return;
    onChangeCriteria({
      ...criteria,
      checkOut: nextCheckOut,
    });
  };

  const validateForm = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!guestForm.fullName.trim() || guestForm.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter the primary guest's full name.";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(guestForm.email.trim())) {
      nextErrors.email = "Please enter a valid email address for confirmation.";
    }
    const digits = guestForm.phone.replace(/\D/g, "");
    if (digits.length < 7) {
      nextErrors.phone = "Please enter a valid contact phone number.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRoom || !pricing) return;
    if (!validateForm()) return;

    const confirmed: ConfirmedReservation = {
      reference: generateBookingReference(),
      roomId: selectedRoom.id,
      roomName: selectedRoom.name,
      roomImage: selectedRoom.image,
      roomCategory: selectedRoom.category,
      checkIn: criteria.checkIn,
      checkOut: criteria.checkOut,
      nights: pricing.nights,
      adults: criteria.adults,
      children: criteria.children,
      selectedAddOnIds: [...selectedAddOnIds],
      subtotalRoom: pricing.roomSubtotal,
      addOnsTotal: pricing.addOnsTotal,
      taxesTotal: pricing.taxes,
      grandTotal: pricing.grandTotal,
      guest: {
        fullName: guestForm.fullName.trim(),
        email: guestForm.email.trim(),
        phone: guestForm.phone.trim(),
        specialRequests: guestForm.specialRequests.trim(),
      },
      createdAt: new Date().toISOString(),
    };

    onConfirmReservation(confirmed);
    setGuestForm(INITIAL_FORM);
    setErrors({});
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-heading"
      className="fixed inset-0 z-50 flex justify-end bg-[#1A2024]/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl h-full bg-[#FAF9F6] border-l border-[#E2DDD5] shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-[#E2DDD5] flex items-center justify-between bg-[#FAF9F6]">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#A68A64] font-semibold">
              {BRAND_INFO.name} · Direct Booking
            </p>
            <h2
              id="drawer-heading"
              className="font-serif text-2xl font-semibold text-[#1A2024]"
            >
              {confirmedReservation && !selectedRoom
                ? "Reservation Confirmed"
                : "Your Reservation"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reservation drawer"
            className="p-2 rounded-full border border-[#E2DDD5] bg-[#F2EFE9] text-[#1A2024] hover:bg-[#E2DDD5] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A4C]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Confirmed View */}
          {confirmedReservation && !selectedRoom ? (
            <div className="space-y-6">
              <div className="p-6 rounded-xl bg-[#F2EFE9] border border-[#4A6B5D]/40 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#4A6B5D] text-white flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#4A6B5D]">
                  Reservation Confirmed
                </p>
                <h3 className="font-serif text-3xl font-semibold text-[#1A2024]">
                  {confirmedReservation.reference}
                </h3>
                <p className="text-sm text-[#5E666B] max-w-sm mx-auto leading-relaxed">
                  We look forward to welcoming you,{" "}
                  <span className="text-[#1A2024] font-medium">
                    {confirmedReservation.guest.fullName}
                  </span>
                  . A confirmation itinerary has been prepared for{" "}
                  <span className="text-[#1A2024] font-medium">
                    {confirmedReservation.guest.email}
                  </span>
                  .
                </p>
              </div>

              {/* Confirmed Room Card */}
              <div className="rounded-xl border border-[#E2DDD5] bg-[#FAF9F6] overflow-hidden">
                <div className="flex items-center gap-4 p-4 border-b border-[#E2DDD5]">
                  <img
                    src={confirmedReservation.roomImage}
                    alt={confirmedReservation.roomName}
                    className="w-20 h-16 rounded-lg object-cover shrink-0"
                  />
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-[#A68A64] font-semibold">
                      {confirmedReservation.roomCategory}
                    </span>
                    <h4 className="font-serif text-xl font-semibold text-[#1A2024]">
                      {confirmedReservation.roomName}
                    </h4>
                  </div>
                </div>
                <div className="p-4 space-y-2.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#5E666B]">Stay Dates</span>
                    <span className="font-medium text-[#1A2024]">
                      {formatDisplayDate(confirmedReservation.checkIn)} –{" "}
                      {formatDisplayDate(confirmedReservation.checkOut)} (
                      {confirmedReservation.nights}{" "}
                      {confirmedReservation.nights === 1 ? "night" : "nights"})
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5E666B]">Guests</span>
                    <span className="font-medium text-[#1A2024]">
                      {confirmedReservation.adults} Adults
                      {confirmedReservation.children > 0
                        ? `, ${confirmedReservation.children} Children`
                        : ""}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5E666B]">Check-in / Check-out</span>
                    <span className="font-medium text-[#1A2024]">
                      {BRAND_INFO.checkInTime} / {BRAND_INFO.checkOutTime}
                    </span>
                  </div>
                  {confirmedReservation.selectedAddOnIds.length > 0 && (
                    <div className="flex justify-between gap-4">
                      <span className="text-[#5E666B]">Selected Add-Ons</span>
                      <span className="font-medium text-[#1A2024] text-right">
                        {STAY_ADDONS.filter((a) =>
                          confirmedReservation.selectedAddOnIds.includes(a.id)
                        )
                          .map((a) => a.label)
                          .join(", ")}
                      </span>
                    </div>
                  )}
                  <div className="pt-3 border-t border-[#E2DDD5] flex justify-between items-baseline">
                    <span className="font-semibold text-[#1A2024]">Total Confirmed</span>
                    <span className="font-serif text-2xl font-semibold text-[#1A2024]">
                      {formatCurrency(confirmedReservation.grandTotal)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onResetReservation();
                    onClose();
                  }}
                  className="flex-1 px-5 py-3 rounded-full border border-[#E2DDD5] bg-[#F2EFE9] text-sm font-medium text-[#1A2024] hover:bg-[#E2DDD5]/60 transition-colors"
                >
                  Book Another Stay
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 px-5 py-3 rounded-full bg-[#1E3A4C] hover:bg-[#152A37] text-white text-sm font-medium transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          ) : !selectedRoom ? (
            /* Empty Reservation Drawer Prompt */
            <div className="space-y-6">
              <div className="p-6 rounded-xl bg-[#F2EFE9] border border-[#E2DDD5] text-center space-y-3">
                <Sparkles className="w-6 h-6 text-[#A68A64] mx-auto" aria-hidden="true" />
                <h3 className="font-serif text-2xl font-medium text-[#1A2024]">
                  Select a sanctuary to begin
                </h3>
                <p className="text-sm text-[#5E666B] leading-relaxed">
                  Choose any room, garden villa, or penthouse below to customize
                  add-ons and receive instant confirmation.
                </p>
                <a
                  href="#rooms"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1E3A4C] hover:bg-[#152A37] text-white text-sm font-medium transition-colors"
                >
                  Browse All Rooms
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <div className="space-y-3">
                <p className="text-xs uppercase tracking-[0.16em] text-[#5E666B] font-semibold">
                  Recommended Quick Picks
                </p>
                {ROOMS.slice(0, 3).map((room) => (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => onSelectRoom(room)}
                    className="w-full text-left flex items-center gap-4 p-3 rounded-xl bg-[#F2EFE9] border border-[#E2DDD5] hover:border-[#A68A64] transition-all"
                  >
                    <img
                      src={room.image}
                      alt={room.name}
                      className="w-20 h-16 rounded-lg object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif text-lg font-semibold text-[#1A2024] truncate">
                        {room.name}
                      </h4>
                      <p className="text-xs text-[#5E666B]">
                        Up to {room.maxGuests} guests · {room.sizeMetric}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-serif text-lg font-semibold text-[#1A2024]">
                        {formatCurrency(room.nightlyRate)}
                      </span>
                      <span className="block text-[11px] text-[#5E666B]">/ night</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* Active Checkout Form */
            <form id="reservation-checkout-form" onSubmit={handleSubmit} className="space-y-6">
              {/* Selected Room Summary */}
              <div className="p-4 rounded-xl bg-[#F2EFE9] border border-[#E2DDD5] flex items-center gap-4">
                <img
                  src={selectedRoom.image}
                  alt={selectedRoom.name}
                  className="w-24 h-20 rounded-lg object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#A68A64] font-semibold">
                    {selectedRoom.category}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-[#1A2024] truncate">
                    {selectedRoom.name}
                  </h3>
                  <p className="text-xs text-[#5E666B] mt-0.5">
                    {selectedRoom.bedConfig} · Up to {selectedRoom.maxGuests} guests
                  </p>
                </div>
                <a
                  href="#rooms"
                  onClick={onClose}
                  className="text-xs font-medium text-[#1E3A4C] hover:underline shrink-0"
                >
                  Change
                </a>
              </div>

              {/* Editable Stay Dates & Guests */}
              <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E2DDD5] space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs uppercase tracking-[0.16em] font-semibold text-[#5E666B]">
                    Stay Dates &amp; Guests
                  </h4>
                  <span className="text-xs font-semibold text-[#4A6B5D]">
                    {nights} {nights === 1 ? "Night" : "Nights"}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="px-3 py-2 rounded-lg bg-[#F2EFE9] border border-[#E2DDD5]">
                    <label
                      htmlFor="drawer-checkin"
                      className="text-[11px] text-[#5E666B] font-medium flex items-center gap-1"
                    >
                      <Calendar className="w-3 h-3 text-[#A68A64]" aria-hidden="true" />
                      Check-in
                    </label>
                    <input
                      id="drawer-checkin"
                      type="date"
                      min={minDate}
                      value={criteria.checkIn}
                      onChange={(e) => handleCheckInChange(e.target.value)}
                      className="w-full bg-transparent text-sm font-medium text-[#1A2024] focus:outline-none mt-0.5"
                    />
                  </div>
                  <div className="px-3 py-2 rounded-lg bg-[#F2EFE9] border border-[#E2DDD5]">
                    <label
                      htmlFor="drawer-checkout"
                      className="text-[11px] text-[#5E666B] font-medium flex items-center gap-1"
                    >
                      <Calendar className="w-3 h-3 text-[#A68A64]" aria-hidden="true" />
                      Check-out
                    </label>
                    <input
                      id="drawer-checkout"
                      type="date"
                      min={addDaysISO(criteria.checkIn, 1)}
                      value={criteria.checkOut}
                      onChange={(e) => handleCheckOutChange(e.target.value)}
                      className="w-full bg-transparent text-sm font-medium text-[#1A2024] focus:outline-none mt-0.5"
                    />
                  </div>
                </div>

                {/* Guest Steppers */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#F2EFE9] border border-[#E2DDD5]">
                    <span className="text-xs font-medium text-[#1A2024] flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-[#A68A64]" aria-hidden="true" />
                      Adults
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Decrease adults"
                        disabled={criteria.adults <= 1}
                        onClick={() =>
                          onChangeCriteria({
                            ...criteria,
                            adults: Math.max(1, criteria.adults - 1),
                          })
                        }
                        className="w-6 h-6 rounded-full border border-[#E2DDD5] bg-[#FAF9F6] flex items-center justify-center disabled:opacity-40"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-semibold w-4 text-center">
                        {criteria.adults}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase adults"
                        disabled={totalGuests >= selectedRoom.maxGuests}
                        onClick={() =>
                          onChangeCriteria({
                            ...criteria,
                            adults: criteria.adults + 1,
                          })
                        }
                        className="w-6 h-6 rounded-full border border-[#E2DDD5] bg-[#FAF9F6] flex items-center justify-center disabled:opacity-40"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#F2EFE9] border border-[#E2DDD5]">
                    <span className="text-xs font-medium text-[#1A2024]">
                      Children
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Decrease children"
                        disabled={criteria.children <= 0}
                        onClick={() =>
                          onChangeCriteria({
                            ...criteria,
                            children: Math.max(0, criteria.children - 1),
                          })
                        }
                        className="w-6 h-6 rounded-full border border-[#E2DDD5] bg-[#FAF9F6] flex items-center justify-center disabled:opacity-40"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-semibold w-4 text-center">
                        {criteria.children}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase children"
                        disabled={totalGuests >= selectedRoom.maxGuests}
                        onClick={() =>
                          onChangeCriteria({
                            ...criteria,
                            children: criteria.children + 1,
                          })
                        }
                        className="w-6 h-6 rounded-full border border-[#E2DDD5] bg-[#FAF9F6] flex items-center justify-center disabled:opacity-40"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Optional Stay Add-Ons */}
              <div className="space-y-3">
                <h4 className="text-xs uppercase tracking-[0.16em] font-semibold text-[#5E666B]">
                  Optional Stay Add-Ons
                </h4>
                <div className="space-y-2.5">
                  {STAY_ADDONS.map((addOn) => {
                    const checked = selectedAddOnIds.includes(addOn.id);
                    const priceLabel =
                      addOn.billingType === "per_night"
                        ? `+${formatCurrency(addOn.price)}/night`
                        : `+${formatCurrency(addOn.price)}`;

                    return (
                      <label
                        key={addOn.id}
                        className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                          checked
                            ? "bg-[#F2EFE9] border-[#1E3A4C]"
                            : "bg-[#FAF9F6] border-[#E2DDD5] hover:border-[#A68A64]"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => onToggleAddOn(addOn.id)}
                          className="mt-1 h-4 w-4 rounded border-[#E2DDD5] accent-[#1E3A4C]"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-medium text-[#1A2024]">
                              {addOn.label}
                            </span>
                            <span className="text-xs font-semibold text-[#1E3A4C] shrink-0">
                              {priceLabel}
                            </span>
                          </div>
                          <p className="text-xs text-[#5E666B] mt-0.5 leading-relaxed">
                            {addOn.description}
                          </p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Transparent Price Breakdown */}
              {pricing && (
                <div className="p-4 rounded-xl bg-[#F2EFE9] border border-[#E2DDD5] space-y-2.5 text-sm">
                  <h4 className="text-xs uppercase tracking-[0.16em] font-semibold text-[#5E666B] mb-1">
                    Price Breakdown
                  </h4>
                  <div className="flex justify-between text-[#1A2024]">
                    <span>
                      {formatCurrency(selectedRoom.nightlyRate)} × {pricing.nights}{" "}
                      {pricing.nights === 1 ? "night" : "nights"}
                    </span>
                    <span className="font-medium">
                      {formatCurrency(pricing.roomSubtotal)}
                    </span>
                  </div>
                  {pricing.addOnsBreakdown.map(({ addOn, total }) => (
                    <div
                      key={addOn.id}
                      className="flex justify-between text-[#5E666B]"
                    >
                      <span>{addOn.label}</span>
                      <span className="font-medium text-[#1A2024]">
                        {formatCurrency(total)}
                      </span>
                    </div>
                  ))}
                  <div className="flex justify-between text-[#5E666B]">
                    <span>Estimated GST &amp; Taxes (18%)</span>
                    <span className="font-medium text-[#1A2024]">
                      {formatCurrency(pricing.taxes)}
                    </span>
                  </div>
                  <div className="pt-3 border-t border-[#E2DDD5] flex justify-between items-baseline">
                    <span className="font-semibold text-[#1A2024]">Total Due at Stay</span>
                    <span className="font-serif text-2xl font-semibold text-[#1A2024]">
                      {formatCurrency(pricing.grandTotal)}
                    </span>
                  </div>
                </div>
              )}

              {/* Guest Details Form */}
              <div className="space-y-4">
                <h4 className="text-xs uppercase tracking-[0.16em] font-semibold text-[#5E666B]">
                  Guest Details
                </h4>
                <div>
                  <label
                    htmlFor="guest-fullname"
                    className="block text-xs font-medium text-[#1A2024] mb-1"
                  >
                    Full Name *
                  </label>
                  <input
                    id="guest-fullname"
                    type="text"
                    value={guestForm.fullName}
                    onChange={(e) => {
                      setGuestForm({ ...guestForm, fullName: e.target.value });
                      if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                    }}
                    placeholder="Ananya Subramanian"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F6] border border-[#E2DDD5] text-sm text-[#1A2024] focus:outline-none focus:border-[#1E3A4C]"
                  />
                  {errors.fullName && (
                    <p className="text-xs text-red-700 mt-1">{errors.fullName}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="guest-email"
                      className="block text-xs font-medium text-[#1A2024] mb-1"
                    >
                      Email Address *
                    </label>
                    <input
                      id="guest-email"
                      type="email"
                      value={guestForm.email}
                      onChange={(e) => {
                        setGuestForm({ ...guestForm, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="ananya@example.in"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F6] border border-[#E2DDD5] text-sm text-[#1A2024] focus:outline-none focus:border-[#1E3A4C]"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-700 mt-1">{errors.email}</p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="guest-phone"
                      className="block text-xs font-medium text-[#1A2024] mb-1"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="guest-phone"
                      type="tel"
                      value={guestForm.phone}
                      onChange={(e) => {
                        setGuestForm({ ...guestForm, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      placeholder="+91 98401 55194"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F6] border border-[#E2DDD5] text-sm text-[#1A2024] focus:outline-none focus:border-[#1E3A4C]"
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-700 mt-1">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="guest-requests"
                    className="block text-xs font-medium text-[#1A2024] mb-1"
                  >
                    Special Requests (Optional)
                  </label>
                  <textarea
                    id="guest-requests"
                    rows={2}
                    value={guestForm.specialRequests}
                    onChange={(e) =>
                      setGuestForm({ ...guestForm, specialRequests: e.target.value })
                    }
                    placeholder="Late arrival time, hypoallergenic pillows, anniversary note..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F6] border border-[#E2DDD5] text-sm text-[#1A2024] focus:outline-none focus:border-[#1E3A4C] resize-none"
                  />
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Sticky Drawer Footer for Active Checkout */}
        {selectedRoom && pricing && (
          <div className="p-5 border-t border-[#E2DDD5] bg-[#FAF9F6] space-y-2.5">
            <button
              type="submit"
              form="reservation-checkout-form"
              className="w-full py-3.5 px-6 rounded-full bg-[#1E3A4C] hover:bg-[#152A37] text-white text-sm font-medium transition-all duration-300 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A4C] focus-visible:ring-offset-2"
            >
              Confirm Reservation · {formatCurrency(pricing.grandTotal)}
            </button>
            <p className="text-[11px] text-center text-[#5E666B] flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#4A6B5D]" aria-hidden="true" />
              Free cancellation up to 48 hours before arrival
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

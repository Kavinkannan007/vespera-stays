"use client";

import React, { useEffect, useState } from "react";
import { BRAND_INFO, Room, STAY_ADDONS } from "@/data/hotelData";
import {
  ConfirmedReservation,
  RESERVATION_STORAGE_KEY,
  SearchCriteria,
  calculateNights,
  calculateStayPricing,
  formatCurrency,
  getDefaultDates,
} from "@/lib/bookingUtils";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PillarsStrip from "@/components/PillarsStrip";
import RoomsCatalog from "@/components/RoomsCatalog";
import RoomDetailsModal from "@/components/RoomDetailsModal";
import ReservationDrawer from "@/components/ReservationDrawer";
import ExperiencesSection from "@/components/ExperiencesSection";
import GallerySection from "@/components/GallerySection";
import ReviewsSection from "@/components/ReviewsSection";
import InquirySection from "@/components/InquirySection";
import FooterSection from "@/components/FooterSection";

export default function HomePage() {
  const defaults = getDefaultDates();

  const [criteria, setCriteria] = useState<SearchCriteria>({
    checkIn: defaults.checkIn,
    checkOut: defaults.checkOut,
    adults: 2,
    children: 0,
  });

  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [detailsRoom, setDetailsRoom] = useState<Room | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);
  const [confirmedReservation, setConfirmedReservation] =
    useState<ConfirmedReservation | null>(null);

  // Hydrate recent confirmed booking from localStorage
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(RESERVATION_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ConfirmedReservation;
        if (parsed && parsed.reference && parsed.roomId) {
          setConfirmedReservation(parsed);
        }
      }
    } catch {
      // Ignore invalid localStorage payload
    }
  }, []);

  const nights = calculateNights(criteria.checkIn, criteria.checkOut);

  const handleCheckAvailability = () => {
    const roomsEl = document.getElementById("rooms");
    if (roomsEl) {
      roomsEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleReserveRoom = (room: Room) => {
    setSelectedRoom(room);
    // Ensure guest count fits the selected room if user had previously set higher
    const total = criteria.adults + criteria.children;
    if (total > room.maxGuests) {
      setCriteria((prev) => ({
        ...prev,
        adults: Math.min(prev.adults, room.maxGuests),
        children: 0,
      }));
    }
    setDrawerOpen(true);
  };

  const handleToggleAddOn = (id: string) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleConfirmReservation = (reservation: ConfirmedReservation) => {
    setConfirmedReservation(reservation);
    setSelectedRoom(null);
    setSelectedAddOnIds([]);
    try {
      window.localStorage.setItem(
        RESERVATION_STORAGE_KEY,
        JSON.stringify(reservation)
      );
    } catch {
      // Ignore storage quota issues
    }
  };

  const handleResetReservation = () => {
    setConfirmedReservation(null);
    setSelectedRoom(null);
    setSelectedAddOnIds([]);
    try {
      window.localStorage.removeItem(RESERVATION_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const mobilePricing = selectedRoom
    ? calculateStayPricing(
        selectedRoom,
        nights,
        selectedAddOnIds,
        STAY_ADDONS,
        BRAND_INFO.taxRate
      )
    : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1A2024]">
      <Navbar
        selectedRoom={selectedRoom}
        confirmedReservation={confirmedReservation}
        onOpenDrawer={() => setDrawerOpen(true)}
      />

      <main className="flex-1">
        <HeroSection
          criteria={criteria}
          minDate={defaults.today}
          onChangeCriteria={setCriteria}
          onCheckAvailability={handleCheckAvailability}
        />

        <PillarsStrip />

        <RoomsCatalog
          criteria={criteria}
          selectedRoomId={selectedRoom?.id ?? null}
          onSelectRoomDetails={(room) => setDetailsRoom(room)}
          onReserveRoom={handleReserveRoom}
          onResetGuests={() =>
            setCriteria((prev) => ({ ...prev, adults: 2, children: 0 }))
          }
        />

        <ExperiencesSection />

        <GallerySection />

        <ReviewsSection />

        <InquirySection />
      </main>

      <FooterSection />

      {/* Mobile Bottom Sticky Bar when a room is selected */}
      {selectedRoom && mobilePricing && (
        <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#FAF9F6]/95 backdrop-blur-md border-t border-[#E2DDD5] px-4 py-3 shadow-[0_-8px_24px_rgba(26,32,36,0.08)]">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#1A2024] truncate">
                {selectedRoom.name}
              </p>
              <p className="text-[11px] text-[#5E666B]">
                {nights} {nights === 1 ? "night" : "nights"} · incl. taxes
              </p>
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="px-5 py-2.5 rounded-full bg-[#1E3A4C] hover:bg-[#152A37] text-white text-xs font-semibold shrink-0 transition-colors"
            >
              Complete Booking · {formatCurrency(mobilePricing.grandTotal)}
            </button>
          </div>
        </div>
      )}

      {/* Room Details Modal */}
      <RoomDetailsModal
        room={detailsRoom}
        nights={nights}
        onClose={() => setDetailsRoom(null)}
        onReserveRoom={handleReserveRoom}
      />

      {/* Slide-over Reservation & Checkout Drawer */}
      <ReservationDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        selectedRoom={selectedRoom}
        onSelectRoom={(room) => setSelectedRoom(room)}
        criteria={criteria}
        minDate={defaults.today}
        onChangeCriteria={setCriteria}
        selectedAddOnIds={selectedAddOnIds}
        onToggleAddOn={handleToggleAddOn}
        confirmedReservation={confirmedReservation}
        onConfirmReservation={handleConfirmReservation}
        onResetReservation={handleResetReservation}
      />
    </div>
  );
}

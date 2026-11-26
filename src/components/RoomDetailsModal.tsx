"use client";

import React, { useEffect, useState } from "react";
import {
  BedDouble,
  Check,
  Compass,
  Layers,
  Maximize2,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import { Room } from "@/data/hotelData";
import { formatCurrency } from "@/lib/bookingUtils";

interface RoomDetailsModalProps {
  room: Room | null;
  nights: number;
  onClose: () => void;
  onReserveRoom: (room: Room) => void;
}

export default function RoomDetailsModal({
  room,
  nights,
  onClose,
  onReserveRoom,
}: RoomDetailsModalProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    setActiveImageIdx(0);
  }, [room?.id]);

  useEffect(() => {
    if (!room) return;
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
  }, [room, onClose]);

  if (!room) return null;

  const images = room.gallery.length > 0 ? room.gallery : [room.image];
  const currentImage = images[activeImageIdx] || room.image;
  const totalStay = room.nightlyRate * nights;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="room-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1A2024]/60 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#FAF9F6] border border-[#E2DDD5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-10 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E2DDD5] px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <span className="text-[11px] uppercase tracking-[0.18em] text-[#A68A64] font-semibold">
              {room.category}
            </span>
            <h3
              id="room-modal-title"
              className="font-serif text-2xl sm:text-3xl font-semibold text-[#1A2024]"
            >
              {room.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close room details"
            className="p-2 rounded-full border border-[#E2DDD5] bg-[#F2EFE9] text-[#1A2024] hover:bg-[#E2DDD5] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A4C]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-8">
          {/* Photo Gallery */}
          <div className="space-y-3">
            <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#F2EFE9] border border-[#E2DDD5]">
              <img
                src={currentImage}
                alt={`${room.name} photo ${activeImageIdx + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
            {images.length > 1 && (
              <div className="grid grid-cols-3 gap-3">
                {images.map((imgUrl, idx) => (
                  <button
                    key={`${room.id}-thumb-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`View photo ${idx + 1} of ${room.name}`}
                    className={`aspect-[16/10] rounded-lg overflow-hidden border transition-all duration-200 ${
                      idx === activeImageIdx
                        ? "border-[#1E3A4C] ring-2 ring-[#1E3A4C]/30"
                        : "border-[#E2DDD5] opacity-75 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Overview + Key Specs */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-4">
              <h4 className="font-serif text-xl font-semibold text-[#1A2024]">
                The Sanctuary
              </h4>
              <p className="text-sm sm:text-base text-[#5E666B] leading-relaxed">
                {room.description}
              </p>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-[#F2EFE9] border border-[#E2DDD5]">
                  <Users className="w-4 h-4 text-[#A68A64] mb-1.5" aria-hidden="true" />
                  <p className="text-[11px] uppercase tracking-wider text-[#5E666B]">
                    Capacity
                  </p>
                  <p className="text-sm font-medium text-[#1A2024]">
                    Up to {room.maxGuests} guests
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-[#F2EFE9] border border-[#E2DDD5]">
                  <BedDouble className="w-4 h-4 text-[#A68A64] mb-1.5" aria-hidden="true" />
                  <p className="text-[11px] uppercase tracking-wider text-[#5E666B]">
                    Bedding
                  </p>
                  <p className="text-sm font-medium text-[#1A2024]">
                    {room.bedConfig}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-[#F2EFE9] border border-[#E2DDD5]">
                  <Maximize2 className="w-4 h-4 text-[#A68A64] mb-1.5" aria-hidden="true" />
                  <p className="text-[11px] uppercase tracking-wider text-[#5E666B]">
                    Dimensions
                  </p>
                  <p className="text-sm font-medium text-[#1A2024]">
                    {room.sizeMetric} / {room.sizeImperial}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-[#F2EFE9] border border-[#E2DDD5] col-span-2 sm:col-span-2">
                  <Compass className="w-4 h-4 text-[#A68A64] mb-1.5" aria-hidden="true" />
                  <p className="text-[11px] uppercase tracking-wider text-[#5E666B]">
                    Outlook
                  </p>
                  <p className="text-sm font-medium text-[#1A2024]">{room.view}</p>
                </div>
                <div className="p-3 rounded-xl bg-[#F2EFE9] border border-[#E2DDD5]">
                  <Layers className="w-4 h-4 text-[#A68A64] mb-1.5" aria-hidden="true" />
                  <p className="text-[11px] uppercase tracking-wider text-[#5E666B]">
                    Location
                  </p>
                  <p className="text-sm font-medium text-[#1A2024]">{room.floor}</p>
                </div>
              </div>
            </div>

            {/* Amenities & Policies */}
            <div className="lg:col-span-5 space-y-5">
              <div className="p-5 rounded-xl bg-[#F2EFE9] border border-[#E2DDD5]">
                <h4 className="font-serif text-xl font-semibold text-[#1A2024] mb-3">
                  Included Amenities
                </h4>
                <ul className="space-y-2.5">
                  {room.fullAmenities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#1A2024]"
                    >
                      <Check
                        className="w-4 h-4 text-[#4A6B5D] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-xl bg-[#FAF9F6] border border-[#E2DDD5] space-y-3">
                <div className="flex items-center gap-2 text-[#1A2024] font-semibold text-sm">
                  <ShieldCheck className="w-4 h-4 text-[#4A6B5D]" aria-hidden="true" />
                  <span>Check-in Rules &amp; Cancellation</span>
                </div>
                <ul className="space-y-1.5 text-xs text-[#5E666B]">
                  {room.houseRules.map((rule) => (
                    <li key={rule}>• {rule}</li>
                  ))}
                </ul>
                <p className="text-xs text-[#5E666B] pt-2 border-t border-[#E2DDD5] leading-relaxed">
                  {room.cancellationPolicy}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Footer CTA */}
        <div className="sticky bottom-0 bg-[#FAF9F6]/95 backdrop-blur-md border-t border-[#E2DDD5] px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-2xl font-semibold text-[#1A2024]">
                {formatCurrency(room.nightlyRate)}
              </span>
              <span className="text-xs text-[#5E666B]">/ night</span>
              <span className="text-xs text-[#4A6B5D] font-medium ml-1">
                · {formatCurrency(totalStay)} for {nights}{" "}
                {nights === 1 ? "night" : "nights"}
              </span>
            </div>
            <p className="text-xs text-[#5E666B]">
              Taxes calculated at checkout · No deposit charged until confirmation
            </p>
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 sm:flex-none px-5 py-2.5 rounded-full border border-[#E2DDD5] bg-[#F2EFE9] text-sm font-medium text-[#1A2024] hover:bg-[#E2DDD5]/60 transition-colors"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onReserveRoom(room);
              }}
              className="flex-1 sm:flex-none px-6 py-2.5 rounded-full bg-[#1E3A4C] hover:bg-[#152A37] text-white text-sm font-medium transition-all duration-300"
            >
              Reserve Room
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

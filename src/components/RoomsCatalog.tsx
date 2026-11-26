"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowUpDown,
  BedDouble,
  Check,
  Eye,
  Maximize2,
  RotateCcw,
  Sparkles,
  Users,
} from "lucide-react";
import {
  AMENITY_FILTERS,
  AmenityFilter,
  ROOM_CATEGORIES,
  ROOMS,
  Room,
  RoomCategory,
  SortOption,
} from "@/data/hotelData";
import {
  SearchCriteria,
  calculateNights,
  formatCurrency,
  formatDisplayDate,
} from "@/lib/bookingUtils";

interface RoomsCatalogProps {
  criteria: SearchCriteria;
  selectedRoomId: string | null;
  onSelectRoomDetails: (room: Room) => void;
  onReserveRoom: (room: Room) => void;
  onResetGuests: () => void;
}

export default function RoomsCatalog({
  criteria,
  selectedRoomId,
  onSelectRoomDetails,
  onReserveRoom,
  onResetGuests,
}: RoomsCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<RoomCategory>("All Stays");
  const [activeAmenity, setActiveAmenity] = useState<AmenityFilter>("All");
  const [sortBy, setSortBy] = useState<SortOption>("recommended");

  const nights = calculateNights(criteria.checkIn, criteria.checkOut);
  const totalGuests = criteria.adults + criteria.children;

  const filteredRooms = useMemo(() => {
    const list = ROOMS.filter((room) => {
      if (activeCategory !== "All Stays" && room.category !== activeCategory) {
        return false;
      }
      if (activeAmenity !== "All" && !room.amenityTags.includes(activeAmenity)) {
        return false;
      }
      if (room.maxGuests < totalGuests) {
        return false;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.nightlyRate - b.nightlyRate);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.nightlyRate - a.nightlyRate);
    }
    return [...list].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }, [activeCategory, activeAmenity, sortBy, totalGuests]);

  const handleResetAll = () => {
    setActiveCategory("All Stays");
    setActiveAmenity("All");
    setSortBy("recommended");
    if (totalGuests > 4) {
      onResetGuests();
    }
  };

  return (
    <section
      id="rooms"
      aria-labelledby="rooms-heading"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#A68A64] font-semibold mb-2.5">
              Accommodations
            </p>
            <h2
              id="rooms-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-tight text-[#1A2024] leading-[1.12]"
            >
              Curated Rooms, Villas &amp; Suites
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5E666B] leading-relaxed">
              Every stay includes thermal spa access, high-speed fiber Wi-Fi, and
              flexible 48-hour modification. Rates below reflect your{" "}
              <span className="text-[#1A2024] font-medium">
                {nights}-{nights === 1 ? "night" : "nights"}
              </span>{" "}
              selection ({formatDisplayDate(criteria.checkIn)} –{" "}
              {formatDisplayDate(criteria.checkOut)}).
            </p>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-end">
            <label htmlFor="room-sort" className="sr-only">
              Sort rooms
            </label>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F2EFE9] border border-[#E2DDD5]">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#5E666B]" aria-hidden="true" />
              <select
                id="room-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-transparent text-xs sm:text-sm font-medium text-[#1A2024] focus:outline-none cursor-pointer pr-1"
              >
                <option value="recommended">Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Room categories"
          className="flex flex-wrap items-center gap-2 pb-4 border-b border-[#E2DDD5]"
        >
          {ROOM_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A4C] ${
                  isActive
                    ? "bg-[#1E3A4C] text-white shadow-sm"
                    : "bg-[#F2EFE9] text-[#5E666B] border border-[#E2DDD5] hover:text-[#1A2024] hover:border-[#A68A64]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Amenity Filter Pills + Count */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-5 mb-6">
          <div
            role="group"
            aria-label="Filter by amenity"
            className="flex flex-wrap items-center gap-2"
          >
            <span className="text-xs uppercase tracking-[0.14em] text-[#5E666B] font-semibold mr-1">
              Amenities:
            </span>
            {AMENITY_FILTERS.map((amenity) => {
              const isActive = activeAmenity === amenity;
              return (
                <button
                  key={amenity}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveAmenity(amenity)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A4C] ${
                    isActive
                      ? "bg-[#1A2024] text-[#FAF9F6]"
                      : "bg-[#FAF9F6] text-[#5E666B] border border-[#E2DDD5] hover:border-[#A68A64] hover:text-[#1A2024]"
                  }`}
                >
                  {amenity}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-[#5E666B] shrink-0">
            Showing{" "}
            <span className="font-semibold text-[#1A2024]">{filteredRooms.length}</span>{" "}
            of {ROOMS.length} sanctuaries for{" "}
            <span className="font-semibold text-[#1A2024]">
              {totalGuests} {totalGuests === 1 ? "guest" : "guests"}
            </span>
          </p>
        </div>

        {/* Empty State */}
        {filteredRooms.length === 0 ? (
          <div className="rounded-xl border border-[#E2DDD5] bg-[#F2EFE9] p-10 sm:p-14 text-center max-w-2xl mx-auto my-8">
            <div className="w-12 h-12 rounded-full bg-[#FAF9F6] border border-[#E2DDD5] flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-5 h-5 text-[#A68A64]" aria-hidden="true" />
            </div>
            <h3 className="font-serif text-2xl font-medium text-[#1A2024] mb-2">
              No sanctuaries match your current filters
            </h3>
            <p className="text-sm text-[#5E666B] leading-relaxed mb-6">
              {totalGuests > 4
                ? `Our individual suites accommodate up to 4 guests. Reset filters to view all rooms or consider a multi-room group stay below.`
                : `Try clearing an amenity filter or switching room categories to view available stays for ${totalGuests} ${
                    totalGuests === 1 ? "guest" : "guests"
                  }.`}
            </p>
            <button
              type="button"
              onClick={handleResetAll}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#1E3A4C] hover:bg-[#152A37] text-white text-sm font-medium transition-all duration-300"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Reset Filters
            </button>
          </div>
        ) : (
          /* Rooms Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredRooms.map((room) => {
              const totalStay = room.nightlyRate * nights;
              const isSelected = selectedRoomId === room.id;

              return (
                <article
                  key={room.id}
                  className={`group flex flex-col rounded-xl bg-[#F2EFE9] border transition-all duration-300 ease-out overflow-hidden ${
                    isSelected
                      ? "border-[#1E3A4C] ring-1 ring-[#1E3A4C]/30 shadow-md"
                      : "border-[#E2DDD5] hover:border-[#A68A64]/80 hover:shadow-[0_14px_34px_-16px_rgba(26,32,36,0.18)]"
                  }`}
                >
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#E2DDD5]">
                    <img
                      src={room.image}
                      alt={`${room.name} — ${room.view}`}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-[#FAF9F6]/92 backdrop-blur-sm text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1A2024] border border-[#E2DDD5]">
                        {room.category}
                      </span>
                    </div>
                    <div className="absolute top-3.5 right-3.5">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#4A6B5D] text-white text-[11px] font-medium shadow-sm">
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-white/90"
                          aria-hidden="true"
                        />
                        Available
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex-1 p-6 flex flex-col">
                    <div className="mb-3">
                      <h3 className="font-serif text-2xl font-semibold text-[#1A2024] leading-snug">
                        {room.name}
                      </h3>
                      <p className="text-xs text-[#5E666B] mt-1">{room.tagline}</p>
                    </div>

                    {/* Key Specs */}
                    <div className="grid grid-cols-3 gap-2 py-3 my-2 border-y border-[#E2DDD5] text-xs text-[#5E666B]">
                      <div className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-[#A68A64] shrink-0" aria-hidden="true" />
                        <span>Up to {room.maxGuests}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <BedDouble className="w-3.5 h-3.5 text-[#A68A64] shrink-0" aria-hidden="true" />
                        <span className="truncate">{room.bedConfig}</span>
                      </div>
                      <div className="flex items-center gap-1.5 justify-end">
                        <Maximize2 className="w-3.5 h-3.5 text-[#A68A64] shrink-0" aria-hidden="true" />
                        <span className="truncate">
                          {room.sizeMetric} / {room.sizeImperial}
                        </span>
                      </div>
                    </div>

                    {/* Amenity Tags */}
                    <div className="flex flex-wrap gap-1.5 mt-2 mb-5">
                      {room.amenityTags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-full bg-[#FAF9F6] border border-[#E2DDD5] text-[11px] font-medium text-[#5E666B]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Pricing & Actions */}
                    <div className="mt-auto pt-4 border-t border-[#E2DDD5] flex flex-col gap-4">
                      <div className="flex items-baseline justify-between gap-2">
                        <div>
                          <span className="font-serif text-2xl font-semibold text-[#1A2024]">
                            {formatCurrency(room.nightlyRate)}
                          </span>
                          <span className="text-xs text-[#5E666B]"> / night</span>
                        </div>
                        <div className="text-right">
                          <span className="text-xs font-semibold text-[#1A2024]">
                            {formatCurrency(totalStay)} total
                          </span>
                          <span className="block text-[11px] text-[#5E666B]">
                            for {nights} {nights === 1 ? "night" : "nights"} · excl. tax
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => onSelectRoomDetails(room)}
                          className="px-4 py-2.5 rounded-full border border-[#E2DDD5] bg-[#FAF9F6] hover:border-[#A68A64] text-[#1A2024] text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A4C]"
                        >
                          <Eye className="w-3.5 h-3.5 text-[#5E666B]" aria-hidden="true" />
                          View Details
                        </button>
                        <button
                          type="button"
                          onClick={() => onReserveRoom(room)}
                          className="px-4 py-2.5 rounded-full bg-[#1E3A4C] hover:bg-[#152A37] text-white text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A4C] focus-visible:ring-offset-2"
                        >
                          {isSelected ? (
                            <>
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              Selected
                            </>
                          ) : (
                            "Reserve Room"
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

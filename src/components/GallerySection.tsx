"use client";

import React, { useEffect, useState } from "react";
import { Expand, X } from "lucide-react";
import { GALLERY_ITEMS, GalleryItem } from "@/data/hotelData";

export default function GallerySection() {
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [lightboxItem]);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#A68A64] font-semibold mb-2.5">
              Architecture &amp; Atmosphere
            </p>
            <h2
              id="gallery-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-tight text-[#1A2024]"
            >
              Inside Vespera Stays
            </h2>
          </div>
          <p className="text-sm text-[#5E666B] max-w-md">
            Travertine colonnades, sunlit harbor suites, and quiet limestone
            courtyards photographed across the property.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item) => (
            <figure
              key={item.id}
              className="group rounded-xl overflow-hidden bg-[#F2EFE9] border border-[#E2DDD5] flex flex-col"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
                aria-label={`Inspect larger photo: ${item.title}`}
                className="relative aspect-[4/3] overflow-hidden bg-[#E2DDD5] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A4C]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#FAF9F6]/90 backdrop-blur-xs text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1A2024] border border-[#E2DDD5]">
                  {item.category}
                </span>
                <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-[#1A2024]/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>
              <figcaption className="p-4 sm:p-5">
                <h3 className="font-serif text-xl font-semibold text-[#1A2024]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#5E666B] mt-1 leading-relaxed">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-[#1A2024]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-2xl overflow-hidden bg-[#FAF9F6] border border-[#E2DDD5] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close photo preview"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#FAF9F6]/90 border border-[#E2DDD5] text-[#1A2024] hover:bg-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="aspect-[16/10] bg-[#1A2024]">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#1A2024]">
                  {lightboxItem.title}
                </h3>
                <p className="text-sm text-[#5E666B] mt-0.5">
                  {lightboxItem.caption}
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#F2EFE9] border border-[#E2DDD5] text-xs font-medium text-[#5E666B] self-start sm:self-center">
                {lightboxItem.category}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

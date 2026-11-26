import React from "react";
import { Quote, Star } from "lucide-react";
import { GUEST_REVIEWS } from "@/data/hotelData";

export default function ReviewsSection() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#F2EFE9]/60 border-y border-[#E2DDD5] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs uppercase tracking-[0.22em] text-[#A68A64] font-semibold mb-2.5">
            Guest Perspectives
          </p>
          <h2
            id="reviews-heading"
            className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-tight text-[#1A2024]"
          >
            Notes from Recent Stays
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5E666B]">
            Verified feedback from guests who booked directly through Vespera
            Stays.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {GUEST_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="rounded-xl bg-[#FAF9F6] border border-[#E2DDD5] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:border-[#A68A64]/80"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div
                    className="flex items-center gap-1"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-[#A68A64] text-[#A68A64]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <Quote className="w-4 h-4 text-[#E2DDD5]" aria-hidden="true" />
                </div>

                <blockquote className="text-sm sm:text-[15px] text-[#1A2024] leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <div className="pt-5 mt-6 border-t border-[#E2DDD5]">
                <p className="font-serif text-lg font-semibold text-[#1A2024]">
                  {review.name}
                </p>
                <p className="text-xs text-[#5E666B] mt-0.5">
                  {review.stayContext} · {review.origin}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

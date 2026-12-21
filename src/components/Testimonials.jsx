import React from "react";
import { siteConfig } from "../config/siteConfig";
import { Quote } from "lucide-react";

export default function Testimonials() {
  const testimonials = siteConfig.testimonials;
  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  const gridClass =
    testimonials.length === 1
      ? "grid-cols-1 max-w-2xl mx-auto"
      : testimonials.length === 2
        ? "grid-cols-1 md:grid-cols-2 max-w-5xl mx-auto"
        : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";

  return (
    <section
      id="testimonials"
      className="py-16 sm:py-20 lg:py-24 bg-[#F8FAF9] relative border-t border-slate-100 scroll-mt-20 md:scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF5EF] text-[#006B45] text-xs font-bold uppercase tracking-wider mb-3">
            Client Feedback
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101820] tracking-tight mb-3">
            What Our Partners Say
          </h2>
          <p className="text-base text-[#64748B]">
            Hear from venue managers and teams who rely on Parkiko for smooth guest arrival experiences.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className={`grid ${gridClass} gap-6 sm:gap-8`}>
          {testimonials.map((item, idx) => (
            <figure
              key={`${item.name}-${idx}`}
              className="group p-6 sm:p-7 rounded-2xl bg-white border border-slate-200/90 hover:border-[#006B45]/40 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#EAF5EF] text-[#006B45] flex items-center justify-center mb-5">
                  <Quote className="w-5 h-5" />
                </div>
                <blockquote className="text-sm sm:text-base text-[#101820] leading-relaxed mb-6">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="pt-4 border-t border-slate-100">
                <p className="text-sm font-bold text-[#101820]">{item.name}</p>
                <p className="text-xs text-[#64748B] mt-0.5">
                  {[item.role, item.org].filter(Boolean).join(" • ")}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

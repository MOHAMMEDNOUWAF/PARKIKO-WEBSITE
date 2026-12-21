import React from "react";
import { siteConfig } from "../config/siteConfig";
import { ShieldCheck, Clock, UserCheck, ArrowRight, MessageCircle, CheckCircle2 } from "lucide-react";

export default function Hero() {
  const { hero } = siteConfig;

  // Selected icon map for benefit badges
  const benefitIcons = {
    "Safe & Secure": ShieldCheck,
    "Quick & Hassle-free": Clock,
    "Professional Team": UserCheck,
  };

  return (
    <section
      id="home"
      className="relative isolate scroll-mt-20 md:scroll-mt-24 pt-24 pb-14 sm:pt-28 sm:pb-16 md:pt-32 md:pb-24 lg:pt-36 lg:pb-28 overflow-x-clip bg-gradient-to-b from-[#EAF5EF]/40 via-white to-white"
    >
      {/* Subtle decorative background blur blob */}
      <div
        aria-hidden="true"
        className="absolute top-10 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-tr from-[#EAF5EF] to-transparent rounded-full filter blur-3xl opacity-60 -z-10 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">

          {/* Left Column: Headline, Copy, Actions */}
          <div className="lg:col-span-7 flex flex-col items-start text-left min-w-0">
            {/* Top Tag / Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAF5EF] border border-[#006B45]/15 text-[#006B45] text-xs sm:text-sm font-semibold mb-5 sm:mb-6 shadow-xs animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-[#006B45] animate-pulse shrink-0" />
              <span>{hero.badge}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-[clamp(2rem,5vw+0.85rem,3.75rem)] font-extrabold text-[#101820] tracking-tight leading-[1.12] mb-5 sm:mb-6 break-words max-w-full">
              {hero.headlineStart}{" "}
              <br className="hidden sm:inline" />
              <span className="text-[#006B45] inline-block relative">
                {hero.headlineHighlight}
                <svg
                  aria-hidden="true"
                  className="absolute -bottom-2 left-0 w-full h-2.5 text-[#006B45]/20 hidden sm:block"
                  viewBox="0 0 260 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3 9C60 3 180 3 257 9"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg lg:text-xl text-[#475569] leading-relaxed max-w-[60ch] mb-7 sm:mb-8 font-normal">
              {hero.description}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto mb-8 sm:mb-10">
              <a
                href={hero.primaryCta.href}
                className="inline-flex items-center justify-center gap-2.5 min-h-12 px-5 sm:px-6 py-3.5 rounded-xl text-base font-semibold text-white bg-[#006B45] hover:bg-[#00452F] shadow-md hover:shadow-lg transition-all duration-200 active:scale-[0.98] group"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href={hero.secondaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-12 px-5 sm:px-6 py-3.5 rounded-xl text-base font-semibold text-[#00452F] bg-[#EAF5EF] hover:bg-[#d8eedf] border border-[#006B45]/20 transition-all duration-200 active:scale-[0.98]"
              >
                <MessageCircle className="w-5 h-5 text-[#006B45] shrink-0" />
                <span>{hero.secondaryCta.label}</span>
              </a>
            </div>

            {/* Three Benefit Indicators */}
            <div className="pt-6 border-t border-slate-100 w-full grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
              {hero.benefits.map((benefit) => {
                const IconComponent = benefitIcons[benefit.title] || ShieldCheck;
                return (
                  <div key={benefit.title} className="flex items-start gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-[#EAF5EF] text-[#006B45] flex items-center justify-center shrink-0 mt-0.5">
                      <IconComponent className="w-4 h-4 text-[#006B45]" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-sm font-bold text-[#101820]">
                        {benefit.title}
                      </h2>
                      <p className="text-xs text-[#475569] mt-0.5 leading-snug">
                        {benefit.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Hero Visual */}
          <div className="lg:col-span-5 relative min-w-0">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Background accent ring */}
              <div
                aria-hidden="true"
                className="absolute -inset-2 bg-gradient-to-tr from-[#006B45]/20 to-[#EAF5EF] rounded-3xl filter blur-xl opacity-70 -z-10 pointer-events-none"
              />

              {/* Main Card Container */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200/80 bg-white">
                <div className="relative aspect-[5/4] w-full overflow-hidden bg-slate-100">
                  <img
                    src={hero.image}
                    srcSet={hero.imageSrcSet}
                    sizes="(max-width: 1023px) calc(100vw - 2rem), 42vw"
                    width={hero.imageWidth}
                    height={hero.imageHeight}
                    alt={hero.imageAlt}
                    className="w-full h-full object-cover object-center hover-zoom-img"
                    loading="eager"
                    fetchPriority="high"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                  {/* Floating Mini Badge (safely inside image bounds to prevent overflow) */}
                  <div className="hidden sm:flex absolute top-3.5 right-3.5 p-2.5 sm:p-3 rounded-xl bg-white/95 backdrop-blur-md shadow-lg border border-white/60 items-center gap-2.5 animate-bounce-subtle">
                    <div className="w-8 h-8 rounded-lg bg-[#EAF5EF] flex items-center justify-center text-[#006B45] shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs text-[#475569] font-semibold uppercase leading-tight">{hero.floatingCardLabel}</p>
                      <p className="text-xs font-bold text-[#00452F] leading-tight">{hero.floatingCardValue}</p>
                    </div>
                  </div>

                  {/* Floating Overlay Badge on the image */}
                  <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 p-3 sm:p-3.5 rounded-xl bg-white/95 backdrop-blur-md shadow-lg border border-white/40 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#006B45] text-white flex items-center justify-center font-bold text-sm shrink-0">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#101820] leading-tight">{hero.cardBadgeTitle}</p>
                      <p className="text-xs text-[#475569] leading-snug">{hero.cardBadgeSubtitle}</p>
                    </div>
                  </div>
                </div>

                {/* Bottom micro-strip */}
                <div className="px-4 py-2 bg-white flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569] border-t border-slate-100">
                  <span className="flex items-center gap-1.5 font-medium text-[#00452F] py-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0"></span>
                    <span>{hero.cardFooterStatus}</span>
                  </span>
                  <a
                    href={hero.cardFooterCtaHref}
                    className="inline-flex items-center min-h-11 px-1 font-semibold text-[#006B45] hover:underline whitespace-nowrap"
                  >
                    {hero.cardFooterCtaLabel} &rarr;
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

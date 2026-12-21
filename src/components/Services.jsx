import React from "react";
import { siteConfig } from "../config/siteConfig";
import { Stethoscope, Hotel, ShoppingBag, ArrowRight, Check, Sparkles } from "lucide-react";

export default function Services() {
  // Map service ID to an appropriate Lucide icon
  const getServiceIcon = (id) => {
    switch (id) {
      case "hospital-valet":
        return Stethoscope;
      case "hotel-valet":
        return Hotel;
      case "mall-valet":
        return ShoppingBag;
      default:
        return Sparkles;
    }
  };

  return (
    <section
      id="services"
      className="py-16 sm:py-20 lg:py-28 bg-[#FFFFFF] relative scroll-mt-20 md:scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF5EF] text-[#006B45] text-xs font-bold uppercase tracking-wider mb-3">
            Specialized Operations
          </div>
          <h2 className="text-[clamp(1.75rem,3vw+0.85rem,3rem)] font-extrabold text-[#101820] tracking-tight mb-4 leading-tight">
            Our Services
          </h2>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-[60ch] mx-auto">
            Tailored, organized, and professional valet management engineered for high-traffic environments where efficiency and guest care matter most.
          </p>
        </div>

        {/* 3 Service Cards Grid — balanced 2-col featured third card on md, 3-col on lg */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {siteConfig.services.map((service, index) => {
            const Icon = getServiceIcon(service.id);
            const isOrphanOnTablet = siteConfig.services.length === 3 && index === 2;

            return (
              <div
                key={service.id}
                className={`group flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-[#006B45]/40 transition-all duration-300 hover-card min-w-0 ${
                  isOrphanOnTablet ? "md:col-span-2 md:grid md:grid-cols-2 lg:col-span-1 lg:flex lg:flex-col" : ""
                }`}
              >
                {/* Card Image */}
                <div
                  className={`relative aspect-[16/10] overflow-hidden bg-slate-100 ${
                    isOrphanOnTablet ? "md:aspect-auto md:h-full lg:aspect-[16/10] lg:h-auto" : ""
                  }`}
                >
                  <img
                    src={service.image}
                    srcSet={service.imageSrcSet}
                    sizes={
                      isOrphanOnTablet
                        ? "(max-width: 767px) calc(100vw - 2rem), (max-width: 1023px) 48vw, 31vw"
                        : "(max-width: 767px) calc(100vw - 2rem), (max-width: 1023px) 46vw, 31vw"
                    }
                    width={service.imageWidth}
                    height={service.imageHeight}
                    alt={service.alt || service.title}
                    className="w-full h-full object-cover hover-zoom-img"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 pointer-events-none" />

                  {/* Sector Tag */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/95 text-[#00452F] shadow-sm backdrop-blur-md">
                      {service.category}
                    </span>
                  </div>

                  {/* Icon Badge */}
                  <div className="absolute bottom-4 right-4 w-11 h-11 rounded-xl bg-white shadow-md flex items-center justify-center text-[#006B45] border border-slate-100 group-hover:bg-[#006B45] group-hover:text-white transition-colors duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 sm:p-7 flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <h3 className="text-xl font-bold text-[#101820] mb-2.5 group-hover:text-[#006B45] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-5">
                      {service.description}
                    </p>

                    {/* Features list */}
                    <div className="pt-4 border-t border-slate-100 space-y-2 mb-4">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                          <Check className="w-4 h-4 text-[#006B45] shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Link to Contact */}
                  <div className="pt-1">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 min-h-11 py-2 text-sm font-semibold text-[#006B45] group-hover:text-[#00452F] transition-colors"
                    >
                      <span>Inquire for Your Facility</span>
                      <ArrowRight className="w-4 h-4 shrink-0 transform group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Custom Quote Banner */}
        <div className="mt-12 sm:mt-14 p-5 sm:p-8 rounded-2xl bg-[#EAF5EF] border border-[#006B45]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 sm:gap-6">
          <div className="flex flex-col xs:flex-row sm:flex-row items-start sm:items-center gap-4 w-full min-w-0">
            <div className="w-12 h-12 rounded-xl bg-[#006B45] text-white flex items-center justify-center shrink-0 shadow-md">
              <Sparkles className="w-6 h-6" />
            </div>
            <div className="min-w-0 break-words">
              <h3 className="text-base font-bold text-[#00452F]">
                Need a Custom Valet Solution for an Event or Commercial Space?
              </h3>
              <p className="text-sm text-[#00452F]/85 mt-0.5">
                We design specialized traffic dispatch and valet management plans for private events, corporate towers, and exhibitions.
              </p>
            </div>
          </div>
          <a
            href={siteConfig.socialLinks.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center min-h-11 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-[#006B45] hover:bg-[#00452F] shadow-sm transition-all active:scale-[0.98]"
          >
            Request Custom Quote
          </a>
        </div>

      </div>
    </section>
  );
}

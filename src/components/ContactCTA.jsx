import React, { useState } from "react";
import { siteConfig } from "../config/siteConfig";
import { MessageCircle, Phone, Mail, MapPin, Send, CheckCircle2, Clock } from "lucide-react";

const ALLOWED_VENUES = new Set([
  "Hospital",
  "Hotel",
  "Mall",
  "Private Event",
  "Commercial Tower",
]);

function cleanSingleLine(value, maxLen) {
  return String(value || "")
    .replace(/\p{Cc}+/gu, " ")
    .trim()
    .slice(0, maxLen);
}

function cleanMultiLine(value, maxLen) {
  return String(value || "")
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => line.replace(/\p{Cc}+/gu, ""))
    .join("\n")
    .trim()
    .slice(0, maxLen);
}

export default function ContactCTA() {
  const { ctaSection, contact, socialLinks } = siteConfig;

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    venueType: "Hospital",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = cleanSingleLine(formData.name, 80);
    const phone = cleanSingleLine(formData.phone, 20);
    const venueType = ALLOWED_VENUES.has(formData.venueType)
      ? formData.venueType
      : "Hospital";
    const message = cleanMultiLine(formData.message, 500);
    if (!name || !phone) return;

    // Build WhatsApp URL with sanitized and URL-encoded form inputs
    const text = encodeURIComponent(
      `Hello Parkiko, my name is ${name}.\nVenue Type: ${venueType}\nPhone: ${phone}\nMessage: ${message || "I would like to inquire about your valet parking services."}`
    );
    const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${text}`;

    // Open blank tab first, detach opener, then navigate so modern browsers do not return null
    const popup = window.open("", "_blank");
    if (popup) {
      popup.opener = null;
      popup.location.href = whatsappUrl;
      setSubmitted(true);
    } else {
      window.location.href = whatsappUrl;
    }
  };

  return (
    <section
      id="contact"
      className="relative isolate bg-[#00452F] py-16 sm:py-20 lg:py-28 overflow-hidden scroll-mt-20 md:scroll-mt-24"
    >
      {/* Background Image with Dark-Green Overlay (z-0 inside isolated section so it stays above page bg) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={ctaSection.backgroundImage}
          srcSet={ctaSection.backgroundSrcSet}
          sizes="100vw"
          width={ctaSection.backgroundWidth}
          height={ctaSection.backgroundHeight}
          alt={ctaSection.backgroundAlt}
          className="w-full h-full object-cover object-center"
          loading="lazy"
        />
        {/* Dark-Green Overlay matching #00452F */}
        <div className="absolute inset-0 bg-[#00452F]/90 backdrop-blur-[2px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-white">

        {/* Main Grid: Info + Headline on Left, Booking Inquiry Form on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">

          {/* Left Column: CTA Messaging */}
          <div className="lg:col-span-7 flex flex-col items-start text-left min-w-0">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-emerald-200 text-xs font-bold uppercase tracking-wider mb-5 sm:mb-6 border border-white/20">
              <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse shrink-0" />
              <span>Direct Valet Coordination</span>
            </span>

            <h2 className="text-[clamp(1.75rem,3.5vw+0.85rem,3rem)] font-extrabold text-white tracking-tight leading-tight mb-4 sm:mb-5 break-words max-w-full">
              {ctaSection.headline}
            </h2>

            <p className="text-base sm:text-lg lg:text-xl text-emerald-50/95 leading-relaxed max-w-[55ch] mb-7 sm:mb-8 font-normal">
              {ctaSection.description}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 w-full sm:w-auto mb-8 sm:mb-10">
              <a
                href={socialLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-12 px-5 sm:px-6 py-3.5 rounded-xl text-base font-bold text-[#00452F] bg-white hover:bg-emerald-50 shadow-lg hover:shadow-xl transition-all duration-200 active:scale-[0.98] text-center"
              >
                <MessageCircle className="w-5 h-5 text-[#006B45] fill-[#006B45]/20 shrink-0" />
                <span>{ctaSection.whatsappCta}</span>
              </a>

              <a
                href={`tel:${contact.phoneRaw}`}
                className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 min-h-12 px-4 sm:px-6 py-3.5 rounded-xl text-sm sm:text-base font-bold text-white bg-white/15 hover:bg-white/25 border border-white/30 backdrop-blur-md transition-all duration-200 active:scale-[0.98] text-center"
              >
                <Phone className="w-5 h-5 text-emerald-200 shrink-0" />
                <span>{ctaSection.callCta}</span>
                <span className="whitespace-nowrap">({contact.phone})</span>
              </a>
            </div>

            {/* Direct Contact Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full pt-6 sm:pt-8 border-t border-white/20 text-sm text-emerald-50">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center text-emerald-200 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-emerald-200 font-semibold uppercase">Email Us</p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex items-center min-h-11 font-medium text-white hover:underline break-all sm:break-normal"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center text-emerald-200 shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-emerald-200 font-semibold uppercase">Availability</p>
                  <p className="font-medium text-white py-2">{contact.operatingHours}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 min-w-0 sm:col-span-2">
                <div className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center text-emerald-200 shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-emerald-200 font-semibold uppercase">Location</p>
                  <p className="font-medium text-white break-words mt-0.5">
                    {contact.address.line1}
                    <br />
                    {contact.address.line2}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Inquiry / Booking Form */}
          <div className="lg:col-span-5 w-full min-w-0">
            <div className="bg-white text-[#101820] p-5 sm:p-8 rounded-2xl shadow-2xl border border-white/20 relative">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-[#00452F]">
                  Request Valet Proposal
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] mt-1">
                  Connect with our operations manager for customized facility or event pricing.
                </p>
              </div>

              {submitted ? (
                <div className="p-6 rounded-xl bg-[#EAF5EF] border border-[#006B45]/20 text-center">
                  <CheckCircle2 className="w-12 h-12 text-[#006B45] mx-auto mb-3" />
                  <h4 className="text-base font-bold text-[#00452F]">Inquiry Sent to WhatsApp!</h4>
                  <p className="text-xs sm:text-sm text-[#475569] mt-1 mb-4">
                    Thank you, {formData.name}. Our valet operations director will reply promptly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="inline-flex items-center justify-center min-h-11 px-4 text-sm font-semibold text-[#006B45] hover:underline"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1" htmlFor="name">
                      Full Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      maxLength={80}
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full min-h-11 px-3.5 py-2.5 rounded-lg border border-slate-300 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#006B45] focus:border-transparent text-slate-900 placeholder:text-slate-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1" htmlFor="phone">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="phone"
                        name="tel"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        required
                        maxLength={20}
                        pattern="[0-9+\-\s()]{7,20}"
                        title="Enter a valid phone number (7–20 digits)"
                        placeholder="+91 96455..."
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full min-h-11 px-3.5 py-2.5 rounded-lg border border-slate-300 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#006B45] focus:border-transparent text-slate-900 placeholder:text-slate-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1" htmlFor="venueType">
                        Facility Type
                      </label>
                      <select
                        id="venueType"
                        name="venueType"
                        value={formData.venueType}
                        onChange={(e) => setFormData({ ...formData, venueType: e.target.value })}
                        className="w-full min-h-11 px-3.5 py-2.5 rounded-lg border border-slate-300 text-base sm:text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#006B45] focus:border-transparent text-slate-900"
                      >
                        <option value="Hospital">Hospital / Healthcare</option>
                        <option value="Hotel">Hotel / Luxury Resort</option>
                        <option value="Mall">Shopping Mall / Retail</option>
                        <option value="Private Event">Wedding / Private Event</option>
                        <option value="Commercial Tower">Corporate Tower</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1" htmlFor="message">
                      Details / Requirements (Optional)
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      maxLength={500}
                      placeholder="Estimated vehicle volume, location, or preferred start date..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full min-h-24 px-3.5 py-2.5 rounded-lg border border-slate-300 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#006B45] focus:border-transparent text-slate-900 placeholder:text-slate-500 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-12 py-3 px-4 rounded-xl font-bold text-white bg-[#006B45] hover:bg-[#00452F] shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2 text-sm sm:text-base"
                  >
                    <Send className="w-4 h-4 shrink-0" />
                    <span>Submit &amp; Connect on WhatsApp</span>
                  </button>

                  <p className="text-xs text-[#475569] text-center">
                    Instant response from Parkiko Valet Operations. No spam guarantee.
                  </p>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

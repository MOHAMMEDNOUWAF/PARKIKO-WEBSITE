import React from "react";
import { ArrowLeft, Shield, FileText, Trash2, Mail } from "lucide-react";
import { siteConfig } from "../config/siteConfig";
import { navigateTo } from "../utils/router";

export default function LegalLayout({ currentPath, badge, title, subtitle, children }) {
  const { legal, contact } = siteConfig;

  const legalTabs = [
    { path: "/privacy-policy", label: "Privacy Policy", icon: Shield },
    { path: "/terms", label: "Terms of Service", icon: FileText },
    { path: "/data-deletion", label: "Data Deletion", icon: Trash2 },
  ];

  return (
    <div className="pt-20 sm:pt-24 pb-14 sm:pb-24 bg-[#F8FAF9] min-h-screen min-h-dvh print-clean">
      {/* Header Banner */}
      <div className="bg-gradient-to-b from-[#EAF5EF]/70 to-[#F8FAF9] border-b border-slate-200/70 pb-8 sm:pb-10 pt-4 sm:pt-6 print-clean">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Back Link */}
          <a
            href="/"
            onClick={(e) => navigateTo("/", e)}
            className="no-print inline-flex items-center gap-2 min-h-11 py-2 text-sm font-semibold text-[#006B45] hover:text-[#00452F] mb-3 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Back to Parkiko Home</span>
          </a>

          {/* Badge */}
          <div className="mb-3">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#EAF5EF] text-[#006B45] border border-[#006B45]/15">
              {badge}
            </span>
          </div>

          {/* Page Title */}
          <h1 className="text-[clamp(1.75rem,3.5vw+0.75rem,2.5rem)] font-extrabold text-[#101820] tracking-tight mb-3 leading-tight break-words">
            {title}
          </h1>
          <p className="text-base text-[#475569] leading-relaxed max-w-[65ch] break-words">
            {subtitle}
          </p>

          {/* Entity & Effective Date Pill Strip */}
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#475569]">
            <span>
              <strong className="text-[#101820]">App:</strong> {legal.appName}
            </span>
            <span className="hidden sm:inline text-slate-300">•</span>
            <span>
              <strong className="text-[#101820]">Developer:</strong> {legal.developerName}
            </span>
            <span className="hidden sm:inline text-slate-300">•</span>
            <span>
              <strong className="text-[#101820]">Effective Date:</strong> {legal.effectiveDate}
            </span>
          </div>

          {/* Route Switcher Tabs (Mobile-friendly, 44px+ tap height) */}
          <nav aria-label="Legal Pages" className="no-print mt-6 flex flex-wrap gap-2">
            {legalTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = currentPath === tab.path;
              return (
                <a
                  key={tab.path}
                  href={tab.path}
                  onClick={(e) => navigateTo(tab.path, e)}
                  className={`inline-flex items-center gap-1.5 min-h-11 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                    isActive
                      ? "bg-[#006B45] text-white shadow-xs"
                      : "bg-white text-[#101820]/85 border border-slate-200 hover:border-[#006B45]/40 hover:text-[#006B45]"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                </a>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main Content Card */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 sm:mt-8">
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 sm:p-8 lg:p-10 space-y-8 text-base text-[#101820] leading-relaxed break-words print-clean">
          {children}
        </div>

        {/* Bottom Contact Strip */}
        <div className="mt-6 p-4 sm:p-5 rounded-2xl bg-[#EAF5EF] border border-[#006B45]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3 text-sm text-[#00452F] print-clean">
          <div>
            <span className="font-bold">Questions about privacy or your data?</span>{" "}
            Contact {legal.developerName} ({legal.cityState}, {legal.country}).
          </div>
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-1.5 min-h-11 font-semibold text-[#006B45] hover:underline shrink-0 break-all sm:break-normal"
          >
            <Mail className="w-4 h-4 shrink-0" />
            <span>{contact.email}</span>
          </a>
        </div>
      </div>
    </div>
  );
}

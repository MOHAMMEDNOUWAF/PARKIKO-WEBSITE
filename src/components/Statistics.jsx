import React from "react";
import { siteConfig } from "../config/siteConfig";
import { Clock, Layers, CalendarCheck, Shield } from "lucide-react";

export default function Statistics() {
  const stats = siteConfig.statistics;
  if (!stats || stats.length === 0) {
    return null;
  }

  const statIcons = [Clock, Layers, CalendarCheck, Shield];

  const gridClass =
    stats.length === 1
      ? "grid-cols-1 max-w-sm mx-auto"
      : stats.length === 2
        ? "grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto"
        : stats.length === 3
          ? "grid-cols-1 sm:grid-cols-3 max-w-5xl mx-auto"
          : "grid-cols-2 lg:grid-cols-4";

  return (
    <section
      aria-label="Key Operational Facts"
      className="bg-[#00452F] text-white py-14 sm:py-16 relative overflow-hidden"
    >
      {/* Decorative subtle ambient circles */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-1/4 w-72 h-72 bg-[#006B45] rounded-full filter blur-3xl opacity-30 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/4 w-72 h-72 bg-[#006B45] rounded-full filter blur-3xl opacity-20 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`grid ${gridClass} gap-6 sm:gap-8 lg:gap-10`}>
          {stats.map((stat, idx) => {
            const Icon = statIcons[idx % statIcons.length] || Shield;
            return (
              <div
                key={stat.label}
                className="flex flex-col items-center text-center p-4 rounded-xl hover:bg-white/5 transition-colors min-w-0"
              >
                <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center text-emerald-200 mb-3 border border-white/15">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-1 font-sans">
                  {stat.value}
                </div>
                <div className="text-sm sm:text-base font-bold text-emerald-100 mb-0.5">
                  {stat.label}
                </div>
                <div className="text-xs sm:text-sm text-white/85 max-w-[220px]">
                  {stat.subtext}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

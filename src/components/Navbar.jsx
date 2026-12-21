import React, { useState, useEffect } from "react";
import { siteConfig } from "../config/siteConfig";
import { Menu, X, Phone, ChevronRight, MessageCircle } from "lucide-react";
import logoImg from "../assets/images/valet-logo.svg";
import { navigateTo } from "../utils/router";

export default function Navbar({ currentPath = "/" }) {
  const [openPath, setOpenPath] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const isHomePage = currentPath === "/";
  const isOpen = openPath === currentPath;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Determine active section for nav highlight (automatically includes #organizations if added to navLinks)
      const sections = siteConfig.navLinks.map((link) => link.href.replace("#", ""));
      const scrollPosition = window.scrollY + 120;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll, handle Escape key, and close when resizing up to desktop nav
  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpenPath(null);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setOpenPath(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [isOpen]);

  const closeMenu = () => setOpenPath(null);
  const toggleMenu = () => setOpenPath((prev) => (prev === currentPath ? null : currentPath));

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 safe-area-header overflow-x-clip transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100"
          : "bg-white border-b border-transparent"
      }`}
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-300 ${
          scrolled ? "py-2.5" : "py-3 sm:py-4"
        }`}
      >
        <div className="flex items-center justify-between gap-2 md:gap-3">
          {/* Logo */}
          <a
            href="/#home"
            onClick={(e) => {
              closeMenu();
              navigateTo("/#home", e);
            }}
            className="flex items-center gap-2 lg:gap-3 min-h-11 min-w-0 shrink group rounded-lg"
            aria-label="PARKIKO Home"
          >
            <div className="relative w-10 h-10 sm:w-11 sm:h-11 shrink-0 rounded-xl overflow-hidden bg-[#EAF5EF] flex items-center justify-center border border-[#006B45]/20 group-hover:border-[#006B45] transition-colors">
              <img
                src={logoImg}
                alt="PARKIKO Logo"
                width="44"
                height="44"
                className="w-full h-full object-contain scale-110"
                onError={(e) => {
                  e.target.style.display = "none";
                  if (e.target.nextSibling) {
                    e.target.nextSibling.style.display = "flex";
                  }
                }}
              />
              <div className="hidden w-full h-full items-center justify-center font-bold text-[#006B45] text-lg">
                P
              </div>
            </div>
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg sm:text-xl lg:text-2xl tracking-tight text-[#00452F] leading-none truncate">
                  PARKIKO
                </span>
                <span className="hidden lg:inline-flex text-xs font-semibold tracking-wider uppercase px-1.5 py-0.5 rounded bg-[#EAF5EF] text-[#006B45] leading-none shrink-0">
                  Valet
                </span>
              </div>
              <span className="text-xs text-[#475569] font-medium tracking-wide leading-tight truncate md:hidden lg:block">
                Valet Parking Service
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-0.5 lg:gap-1.5 min-w-0">
            {siteConfig.navLinks.map((link) => {
              const isActive = isHomePage && activeSection === link.href.replace("#", "");
              const targetHref = `/${link.href}`;
              return (
                <a
                  key={link.label}
                  href={targetHref}
                  onClick={(e) => navigateTo(targetHref, e)}
                  className={`inline-flex items-center min-h-11 px-2 lg:px-3.5 py-2 rounded-lg text-[13px] lg:text-sm font-medium whitespace-nowrap transition-all ${
                    isActive
                      ? "text-[#006B45] bg-[#EAF5EF] font-semibold"
                      : "text-[#101820]/85 hover:text-[#006B45] hover:bg-slate-50"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Action Buttons (Desktop / Tablet) */}
          <div className="hidden md:flex items-center gap-2 lg:gap-3 shrink-0">
            <a
              href={`tel:${siteConfig.contact.phoneRaw}`}
              className="inline-flex items-center justify-center gap-2 min-w-11 min-h-11 px-2.5 xl:px-3 py-2 rounded-lg text-sm font-semibold text-[#00452F] bg-[#EAF5EF]/60 xl:bg-transparent hover:text-[#006B45] hover:bg-[#EAF5EF] transition-colors whitespace-nowrap"
              title={`Call ${siteConfig.contact.phone}`}
              aria-label={`Call Parkiko at ${siteConfig.contact.phone}`}
            >
              <Phone className="w-4 h-4 text-[#006B45] shrink-0" />
              <span className="hidden xl:inline">{siteConfig.contact.phone}</span>
            </a>

            <a
              href="/#contact"
              onClick={(e) => navigateTo("/#contact", e)}
              className="inline-flex items-center justify-center min-h-11 px-3.5 lg:px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-[#006B45] hover:bg-[#00452F] shadow-sm hover:shadow transition-all duration-200 active:scale-[0.98] whitespace-nowrap"
            >
              Get in Touch
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden shrink-0">
            <a
              href={`tel:${siteConfig.contact.phoneRaw}`}
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#006B45] bg-[#EAF5EF] hover:bg-[#006B45] hover:text-white transition-colors"
              aria-label={`Call Parkiko at ${siteConfig.contact.phone}`}
            >
              <Phone className="w-5 h-5" />
            </a>
            <button
              type="button"
              onClick={toggleMenu}
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-700 hover:text-[#006B45] hover:bg-slate-100 transition-colors"
              aria-label={isOpen ? "Close Menu" : "Open Menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-nav-menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden bg-white border-b border-slate-200 shadow-xl max-h-[calc(100vh-4.75rem)] max-h-[calc(100dvh-4.75rem)] overflow-y-auto overscroll-contain animate-slide-down"
        >
          <div className="px-4 pt-3 pb-6 space-y-1.5">
            {siteConfig.navLinks.map((link) => {
              const isActive = isHomePage && activeSection === link.href.replace("#", "");
              const targetHref = `/${link.href}`;
              return (
                <a
                  key={link.label}
                  href={targetHref}
                  onClick={(e) => {
                    closeMenu();
                    navigateTo(targetHref, e);
                  }}
                  className={`flex items-center justify-between min-h-11 px-3.5 py-2.5 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? "bg-[#EAF5EF] text-[#006B45] font-semibold"
                      : "text-slate-700 hover:bg-slate-50 hover:text-[#006B45]"
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 opacity-60 shrink-0" />
                </a>
              );
            })}

            <div className="pt-4 border-t border-slate-100 flex flex-col gap-2.5">
              <a
                href={siteConfig.socialLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="flex items-center justify-center gap-2 w-full min-h-11 py-3 px-4 rounded-lg text-sm font-semibold text-[#00452F] bg-[#EAF5EF] hover:bg-[#d8eedf] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#006B45]" />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href="/#contact"
                onClick={(e) => {
                  closeMenu();
                  navigateTo("/#contact", e);
                }}
                className="flex items-center justify-center w-full min-h-11 py-3 px-4 rounded-lg text-sm font-semibold text-white bg-[#006B45] hover:bg-[#00452F] shadow-sm transition-colors"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

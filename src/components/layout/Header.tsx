"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ChevronDown, ArrowUpRight, ArrowRight, ChevronRight } from "lucide-react";
import { headerNavLinks } from "@/data/navigation";
import {
  venuesData,
  sapphireCeremonies,
  concordOccasions,
  executiveRoomEvents,
  nh87Events,
  k2barEvents,
  fernEvents,
  kumaonCafeEvents,
  nh87PoolLawnEvents,
  poolLawnEvents,
} from "@/data/venues";
import { siteConfig } from "@/config/site";
import MobileNavigation from "./MobileNavigation";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface SubmenuEvent {
  id: string;
  name: string;
  category: string;
  href: string;
}

interface VenueSubmenuConfig {
  title: string;
  subtitle: string;
  capacity: string;
  align?: "top" | "center" | "bottom";
  events: SubmenuEvent[];
}

const VENUE_SUBMENUS: Record<string, VenueSubmenuConfig> = {
  sapphire: {
    title: `Sapphire Celebrations (${sapphireCeremonies.length})`,
    subtitle: "Pillarless ballroom & pre-function lawn",
    capacity: "Capacity up to 300 guests",
    align: "top",
    events: sapphireCeremonies,
  },
  "nh-87": {
    title: `NH 87 Celebrations (${nh87Events.length})`,
    subtitle: "Dining, lounge & celebratory functions",
    capacity: "Capacity up to 120 guests",
    align: "top",
    events: nh87Events,
  },
  concord: {
    title: `Concord Occasions (${concordOccasions.length})`,
    subtitle: "Versatile hall & entertainment space",
    capacity: "Capacity up to 300 guests",
    align: "bottom",
    events: concordOccasions,
  },
  "executive-room": {
    title: `Executive Occasions (${executiveRoomEvents.length})`,
    subtitle: "Meeting, Conference & Small Functions",
    capacity: "Capacity up to 60 guests",
    align: "center",
    events: executiveRoomEvents,
  },
  "k2-bar": {
    title: `K2BAR Parties (${k2barEvents.length})`,
    subtitle: "Night Party & Kitty Party Lounge",
    capacity: "Capacity up to 80 guests",
    align: "bottom",
    events: k2barEvents,
  },
  fern: {
    title: `Fern Meetings (${fernEvents.length})`,
    subtitle: "Business Summits & Boards",
    capacity: "Capacity up to 40 delegates",
    align: "bottom",
    events: fernEvents,
  },
  "kumaon-cafe": {
    title: `Kumaon Cafe Events (${kumaonCafeEvents.length})`,
    subtitle: "Socials & Dining Gatherings",
    capacity: "Capacity up to 50 guests",
    align: "bottom",
    events: kumaonCafeEvents,
  },
  "nh87-pool-lawn": {
    title: `NH87+Pool Celebrations (${nh87PoolLawnEvents.length})`,
    subtitle: "Weddings, Roka & Galas",
    capacity: "Capacity up to 600 guests",
    align: "bottom",
    events: nh87PoolLawnEvents,
  },
  "pool-lawn": {
    title: `Pool Lawn Celebrations (${poolLawnEvents.length})`,
    subtitle: "Outdoor Weddings & Galas",
    capacity: "Capacity up to 500 guests",
    align: "top",
    events: poolLawnEvents,
  },
};

const HIDDEN_DROPDOWN_SLUGS = new Set(["nh87-pool-lawn", "meeting-room"]);

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBookingNotice, setShowBookingNotice] = useState(false);
  const [venuesDropdownOpen, setVenuesDropdownOpen] = useState(false);
  const [activeSubmenuSlug, setActiveSubmenuSlug] = useState<string | null>(null);
  const [menuDismissed, setMenuDismissed] = useState(false);
  const venuesNavRef = useRef<HTMLDivElement | null>(null);
  const submenuTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const visibleVenues = venuesData.filter(
    (venue) => !HIDDEN_DROPDOWN_SLUGS.has(venue.slug)
  );
  const visibleSubmenus = visibleVenues.filter(
    (venue) => Boolean(VENUE_SUBMENUS[venue.slug])
  );

  const clearSubmenuTimeout = () => {
    if (submenuTimeoutRef.current) {
      clearTimeout(submenuTimeoutRef.current);
      submenuTimeoutRef.current = null;
    }
  };

  const closeVenuesDropdown = () => {
    clearSubmenuTimeout();
    setVenuesDropdownOpen(false);
    setActiveSubmenuSlug(null);
    setMenuDismissed(true);
    if (venuesNavRef.current) {
      venuesNavRef.current.setAttribute("data-dismissed", "true");
    }
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  };

  const resetMenuDismissed = () => {
    setMenuDismissed(false);
    if (venuesNavRef.current) {
      venuesNavRef.current.removeAttribute("data-dismissed");
    }
  };

  useEffect(() => {
    return () => {
      clearSubmenuTimeout();
    };
  }, []);

  const prevPathnameRef = useRef(pathname);

  // Close dropdowns on actual route change (not initial mount)
  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      closeVenuesDropdown();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Scroll detection for header background transition
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleBookNow = () => {
    if (siteConfig.booking.isConfigured && siteConfig.booking.engineUrl) {
      window.open(siteConfig.booking.engineUrl, "_blank", "noopener,noreferrer");
    } else {
      setShowBookingNotice(true);
    }
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-300 w-full bg-white/95 backdrop-blur-md border-b border-[#E8E8F0] shadow-sm",
          isScrolled ? "py-3.5" : "py-4"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between">
          {/* Hotel Branding */}
          <Link
            href="/"
            className="group flex flex-col items-center text-center focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C6A568] rounded"
          >
            <span className="font-serif text-lg sm:text-xl lg:text-2xl tracking-[0.24em] font-medium transition-colors leading-none text-center pl-1 text-[#0E0D35] group-hover:text-[#AA8B54]">
              VYAH
            </span>
            <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-[#B59457] [-webkit-text-stroke:0.4px_#000000] mt-1 font-sans font-light text-center">
              By Radisson Blu Rudrapur
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7 xl:space-x-8">
            {headerNavLinks.map((link) => {
              const isHome = link.href === "/";
              const isVenues = link.href === "/venues";
              const isActive =
                pathname === link.href || (isVenues && pathname.startsWith("/venues"));

              if (isVenues) {
                return (
                  <div
                    key={link.href}
                    ref={venuesNavRef}
                    data-dismissed={menuDismissed ? "true" : undefined}
                    className="relative group venues-nav-group py-2"
                    onMouseEnter={() => {
                      if (!menuDismissed) setVenuesDropdownOpen(true);
                    }}
                    onMouseLeave={() => {
                      clearSubmenuTimeout();
                      setVenuesDropdownOpen(false);
                      setActiveSubmenuSlug(null);
                      resetMenuDismissed();
                    }}
                  >
                    <Link
                      href="/venues"
                      onClick={closeVenuesDropdown}
                      className={cn(
                        "text-xs xl:text-[13px] uppercase tracking-[0.16em] font-medium transition-colors relative py-1 hover:text-[#C6A568] inline-flex items-center gap-1",
                        isActive ? "text-[#C6A568] font-semibold" : "text-[#2B2B38]"
                      )}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={cn(
                          "w-3.5 h-3.5 transition-transform duration-200 text-[#C6A568]/80",
                          !menuDismissed && "group-hover:rotate-180",
                          venuesDropdownOpen && !menuDismissed && "rotate-180 text-[#C6A568]"
                        )}
                      />
                      {isActive && (
                        <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#C6A568] rounded-full" />
                      )}
                    </Link>

                    {/* Venues Mega Dropdown Menu */}
                    <div
                      className={cn(
                        "venues-dropdown-panel absolute top-full left-1/2 -translate-x-1/2 pt-2.5 sm:pt-3 transition-all duration-200 z-50",
                        "group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:pointer-events-auto",
                        "group-focus-within:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:pointer-events-auto",
                        venuesDropdownOpen && !menuDismissed
                          ? "opacity-100 visible translate-y-0 pointer-events-auto"
                          : "opacity-0 invisible -translate-y-2 pointer-events-none"
                      )}
                    >
                      {/* Main Panel + Sibling Flyout Wrapper (prevents clipping on short screens) */}
                      <div className="relative venues-dropdown-shell">
                        {/* Left Panel: Scrollable Venues List */}
                        <div className="w-[min(48vw,360px)] xl:w-[400px] max-h-[calc(100dvh-5.5rem)] flex flex-col bg-white border border-[#E8E8F0] rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.18)] p-3.5 sm:p-5 text-[#0E0D35]">
                          {/* Dropdown Header */}
                          <div className="flex items-center justify-between pb-2.5 mb-2.5 sm:pb-3 sm:mb-3 border-b border-[#E8E8F0] shrink-0">
                            <span className="text-[10px] uppercase tracking-[0.22em] text-[#AA8B54] font-semibold">
                              All Venues &amp; Spaces ({visibleVenues.length})
                            </span>
                            <Link
                              href="/venues"
                              onClick={closeVenuesDropdown}
                              className="text-[11px] text-[#5A5A68] hover:text-[#C6A568] uppercase tracking-wider flex items-center gap-1 transition-colors font-medium"
                            >
                              <span>Overview</span>
                              <ArrowRight className="w-3 h-3 text-[#C6A568]" />
                            </Link>
                          </div>

                          {/* Scrollable List of Venues */}
                          <div className="space-y-0.5 flex-1 min-h-0 overflow-y-auto overscroll-contain pr-1.5 venue-dropdown-scroll">
                            {visibleVenues.map((venue) => {
                              const submenu = VENUE_SUBMENUS[venue.slug];
                              const isSubmenuActive = activeSubmenuSlug === venue.slug;

                              if (submenu) {
                                return (
                                  <div
                                    key={venue.id}
                                    data-venue-trigger={venue.slug}
                                    onMouseEnter={() => {
                                      clearSubmenuTimeout();
                                      setActiveSubmenuSlug(null);
                                    }}
                                    className={cn(
                                      "group/item flex items-center justify-between p-2.5 rounded-lg transition-all hover:bg-[#FAF8F5] hover:ring-1 hover:ring-[#C6A568]/40",
                                      isSubmenuActive && "bg-[#FAF8F5] ring-1 ring-[#C6A568]/40"
                                    )}
                                  >
                                    <Link
                                      href={`/venues/${venue.slug}`}
                                      onClick={closeVenuesDropdown}
                                      className="flex-1 min-w-0 pr-2"
                                    >
                                      <span
                                        className={cn(
                                          "font-serif text-base transition-colors block truncate group-hover/item:text-[#AA8B54]",
                                          isSubmenuActive
                                            ? "text-[#AA8B54] font-medium"
                                            : "text-[#0E0D35]"
                                        )}
                                      >
                                        {venue.name}
                                      </span>
                                      <span className="text-[10px] text-[#77766D] uppercase tracking-wider block truncate">
                                        {venue.category}
                                      </span>
                                    </Link>
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        clearSubmenuTimeout();
                                        setActiveSubmenuSlug((prev) =>
                                          prev === venue.slug ? null : venue.slug
                                        );
                                      }}
                                      aria-label={`Show ${venue.name} events`}
                                      aria-expanded={isSubmenuActive}
                                      className="flex items-center gap-1.5 shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C6A568] rounded"
                                    >
                                      <span
                                        className={cn(
                                          "text-[9px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded transition-all group-hover/item:bg-[#C6A568]/20 group-hover/item:text-[#AA8B54]",
                                          isSubmenuActive
                                            ? "bg-[#C6A568]/20 text-[#AA8B54]"
                                            : "bg-[#FAF8F5] text-[#8C7A5B]"
                                        )}
                                      >
                                        {submenu.events.length} Events
                                      </span>
                                      <ChevronRight
                                        className={cn(
                                          "w-4 h-4 transition-all duration-200 group-hover/item:text-[#AA8B54] group-hover/item:translate-x-1",
                                          isSubmenuActive
                                            ? "text-[#AA8B54] translate-x-1"
                                            : "text-[#77766D]"
                                        )}
                                      />
                                    </button>
                                  </div>
                                );
                              }

                              return (
                                <Link
                                  key={venue.id}
                                  href={`/venues/${venue.slug}`}
                                  onMouseEnter={() => {
                                    clearSubmenuTimeout();
                                    setActiveSubmenuSlug(null);
                                  }}
                                  onClick={closeVenuesDropdown}
                                  className="group/item flex items-center justify-between p-2.5 rounded-lg hover:bg-[#FAF8F5] transition-colors"
                                >
                                  <div>
                                    <div className="flex items-center gap-2">
                                      <span className="font-serif text-base text-[#0E0D35] group-hover/item:text-[#AA8B54] transition-colors">
                                        {venue.name}
                                      </span>
                                      {venue.isUpcoming && (
                                        <span className="text-[9px] bg-[#C6A568]/20 text-[#AA8B54] px-1.5 py-0.5 rounded font-mono font-medium">
                                          Upcoming
                                        </span>
                                      )}
                                    </div>
                                    <span className="text-[10px] text-[#77766D] uppercase tracking-wider block">
                                      {venue.category}
                                    </span>
                                  </div>
                                  <span className="text-xs text-[#77766D] group-hover/item:text-[#AA8B54] group-hover/item:translate-x-1 transition-all">
                                    &rarr;
                                  </span>
                                </Link>
                              );
                            })}
                          </div>

                          {/* Bottom Quick Action */}
                          <div className="mt-3 pt-2.5 sm:mt-4 sm:pt-3 border-t border-[#E8E8F0] flex items-center justify-between gap-2 text-xs shrink-0">
                            <span className="text-[#77766D] text-[11px] font-light">
                              Hosting a celebration or summit?
                            </span>
                            <Link
                              href="/contact"
                              onClick={closeVenuesDropdown}
                              className="text-[#AA8B54] hover:underline font-medium text-[11px] uppercase tracking-wider whitespace-nowrap"
                            >
                              Enquire Now &rarr;
                            </Link>
                          </div>
                        </div>

                        {/* Right Panels: Flyout Submenus (outside overflow-y-auto, driven by pure CSS :has() hover/focus + click state) */}
                        {visibleSubmenus.map((venue) => {
                          const submenu = VENUE_SUBMENUS[venue.slug];
                          const isOpen = activeSubmenuSlug === venue.slug;
                          const alignClass =
                            submenu.align === "bottom"
                              ? "bottom-0"
                              : submenu.align === "center"
                                ? "top-1/2 -translate-y-1/2"
                                : "top-0";

                          return (
                            <div
                              key={venue.slug}
                              data-submenu-panel={venue.slug}
                              data-open={isOpen ? "true" : "false"}
                              className={cn(
                                "absolute left-full -ml-5 pl-[30px] xl:pl-[34px]",
                                alignClass
                              )}
                            >
                              <div className="w-[min(44vw,320px)] xl:w-[340px] max-h-[calc(100dvh-5.5rem)] flex flex-col bg-white border border-[#E8E8F0] rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.2)] p-4 text-[#0E0D35]">
                                {/* Submenu Header */}
                                <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-[#E8E8F0] shrink-0 gap-2">
                                  <div className="min-w-0">
                                    <span className="text-[10px] uppercase tracking-[0.22em] text-[#AA8B54] font-semibold block truncate">
                                      {submenu.title}
                                    </span>
                                    <span className="text-[10px] text-[#77766D] font-light block truncate">
                                      {submenu.subtitle}
                                    </span>
                                  </div>
                                  <Link
                                    href={`/venues/${venue.slug}`}
                                    onClick={closeVenuesDropdown}
                                    className="text-[10px] text-[#5A5A68] hover:text-[#C6A568] uppercase tracking-wider flex items-center gap-1 transition-colors font-medium shrink-0"
                                  >
                                    <span>Details</span>
                                    <ArrowRight className="w-3 h-3 text-[#C6A568]" />
                                  </Link>
                                </div>

                                {/* Scrollable Event List */}
                                <div className="space-y-1 flex-1 min-h-0 overflow-y-auto overscroll-contain pr-1 venue-dropdown-scroll select-none">
                                  {submenu.events.map((item) => (
                                    <Link
                                      key={item.id}
                                      href={item.href}
                                      onClick={closeVenuesDropdown}
                                      className="group/event flex items-center justify-between p-2 rounded-lg border border-transparent hover:border-[#E8E8F0] hover:bg-[#FAF8F5] transition-all"
                                    >
                                      <div>
                                        <span className="font-serif text-[13px] font-medium text-[#0E0D35] group-hover/event:text-[#AA8B54] transition-colors block leading-tight">
                                          {item.name}
                                        </span>
                                        <span className="text-[9.5px] text-[#77766D] uppercase tracking-wider block mt-0.5">
                                          {item.category}
                                        </span>
                                      </div>
                                      <span className="text-xs text-[#77766D] group-hover/event:text-[#AA8B54] group-hover/event:translate-x-1 transition-all">
                                        &rarr;
                                      </span>
                                    </Link>
                                  ))}
                                </div>

                                {/* Submenu Footer */}
                                <div className="mt-3 pt-2.5 border-t border-[#E8E8F0] flex items-center justify-between text-xs shrink-0 gap-2">
                                  <span className="text-[#77766D] text-[10px] font-light">
                                    {submenu.capacity}
                                  </span>
                                  <Link
                                    href={`/contact?venue=${venue.slug}`}
                                    onClick={closeVenuesDropdown}
                                    className="text-[#AA8B54] hover:underline font-medium text-[10px] uppercase tracking-wider whitespace-nowrap"
                                  >
                                    Enquire Now &rarr;
                                  </Link>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-xs xl:text-[13px] uppercase tracking-[0.16em] font-medium transition-colors relative py-1 hover:text-[#C6A568]",
                    isHome && "ml-4 xl:ml-8",
                    isActive ? "text-[#C6A568] font-semibold" : "text-[#2B2B38]"
                  )}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#C6A568] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <Button
              variant="primary-gold"
              size="sm"
              onClick={handleBookNow}
              className="px-5 py-2.5 text-xs font-semibold tracking-widest shadow-sm hover:scale-[1.02]"
            >
              Book Now
            </Button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={handleBookNow}
              className="bg-[#C6A568] text-[#0E0D35] text-[11px] font-semibold uppercase tracking-wider px-3 py-1.5 rounded"
            >
              Book
            </button>
            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="p-2 text-[#0E0D35] hover:text-[#AA8B54] transition-colors focus:outline-none focus:ring-2 focus:ring-[#C6A568] rounded-md"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <MobileNavigation
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onBookNowClick={handleBookNow}
      />

      {/* Transparent Booking Engine Notice Modal */}
      {showBookingNotice && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in"
        >
          <div className="bg-white border border-[#E8E8F0] text-[#0E0D35] rounded-xl max-w-md w-full p-6 sm:p-7 shadow-2xl relative">
            <h3 className="font-serif text-2xl text-[#0E0D35] mb-2">
              Book Your Stay
            </h3>
            <p className="text-[#5A5A68] text-xs sm:text-sm leading-relaxed mb-5 font-light">
              The direct booking gateway for Radisson Hotel Rudrapur is in the process of finalizing PMS integration.
              <br />
              <br />
              Please contact the 24/7 reservations desk for instant room confirmations, executive packages, and group tariffs:
            </p>

            <div className="space-y-3 bg-[#FAF8F5] p-4 rounded-lg border border-[#E8E8F0] mb-6 text-xs sm:text-sm">
              <div className="flex justify-between items-center">
                <span className="text-[#AA8B54] font-medium">Call Reservations:</span>
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="text-[#0E0D35] hover:text-[#C6A568] font-semibold"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#AA8B54] font-medium">WhatsApp Desk:</span>
                <a
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#AA8B54] hover:underline flex items-center gap-1 font-semibold"
                >
                  Message Desk <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="flex gap-3">
              <Link
                href="/contact"
                onClick={() => setShowBookingNotice(false)}
                className="flex-1 bg-[#C6A568] hover:bg-[#b59457] text-[#0E0D35] font-semibold py-2.5 px-4 rounded-md text-xs uppercase tracking-wider text-center transition-colors shadow-sm"
              >
                Go to Enquiry Form
              </Link>
              <button
                type="button"
                onClick={() => setShowBookingNotice(false)}
                className="px-4 py-2.5 border border-[#E8E8F0] text-[#5A5A68] hover:bg-[#FAF8F5] rounded-md text-xs uppercase tracking-wider transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Header;

"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  MapPin,
  Mail,
  Headphones,
  Home,
  Building2,
  Users,
  Info,
  MessageSquare,
  Heart,
  Search,
  Menu,
  X,
} from "lucide-react";
import { useFavorites } from "./FavoritesContext";

const LINKS = [
  { label: "Home", href: "/", icon: Home },
  { label: "Properties", href: "/properties", icon: Building2 },
  { label: "Advisors", href: "/agents", icon: Users },
  { label: "About Us", href: "/about", icon: Info },
  { label: "Contact", href: "/contact", icon: MessageSquare },
];

export function Header() {
  const pathname = usePathname();
  const { favorites } = useFavorites();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-xs">
      {/* Tier 1: Navy Utility Bar (The7 Elementor Corporate) */}
      <div className="bg-[#142546] text-xs text-slate-200">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-5">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#FF9800]" />
              412 Mercer St, New York, NY 10013
            </span>
            <span className="hidden items-center gap-1.5 sm:flex">
              <Mail className="h-3.5 w-3.5 text-[#FF9800]" />
              advisory@verve-estates.demo
            </span>
          </div>
          <div className="hidden items-center gap-4 text-[11px] font-medium text-slate-300 md:flex">
            <span>New York</span>
            <span>•</span>
            <span>Beverly Hills</span>
            <span>•</span>
            <span>Aspen</span>
          </div>
        </div>
      </div>

      {/* Tier 2: Brand Logo & Consultation Phone */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FF9800] font-editorial text-2xl font-bold text-white shadow-xs">
              V
            </div>
            <div className="leading-tight">
              <span className="font-editorial block text-2xl font-bold tracking-tight uppercase text-[#142546]">
                VERVE ESTATES
              </span>
              <span className="block text-xs font-semibold text-[#FF9800]">
                Your trusted real estate partner
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className="hidden text-right sm:block"
            >
              <span className="flex items-center justify-end gap-1.5 text-xs font-bold text-[#FF9800]">
                <Headphones className="h-3.5 w-3.5" />
                Get free consultation!
              </span>
              <span className="font-editorial block text-xl font-bold tracking-tight text-[#142546]">
                +1-310-555-0192
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
              className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-[#142546] md:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Tier 3: Icon-Prefixed Navigation Bar with Top Orange Active Indicator */}
      <div className="hidden border-b border-slate-200 bg-white md:block">
        <div className="mx-auto flex h-13 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <nav className="flex h-full items-center gap-8">
            {LINKS.map((link) => {
              const active = pathname === link.href;
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative flex h-full items-center gap-2 text-sm font-semibold transition ${
                    active
                      ? "text-[#142546]"
                      : "text-slate-600 hover:text-[#FF9800]"
                  }`}
                >
                  {active && (
                    <span className="absolute top-0 right-0 left-0 h-[3px] bg-[#FF9800]" />
                  )}
                  <Icon
                    className={`h-4 w-4 ${active ? "text-[#FF9800]" : "text-slate-400"}`}
                  />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-4 border-l border-slate-200 pl-5">
            <Link
              href="/properties"
              aria-label="Search properties"
              className="text-slate-500 transition hover:text-[#FF9800]"
            >
              <Search className="h-4.5 w-4.5" />
            </Link>
            <Link
              href="/properties?saved=1"
              aria-label="Saved properties"
              className="flex items-center gap-1.5 text-slate-600 transition hover:text-[#FF9800]"
            >
              <Heart className="h-4.5 w-4.5" />
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-slate-100 px-1.5 text-[11px] font-bold text-[#142546]">
                {favorites.length}
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="border-b border-slate-200 bg-white px-6 py-5 shadow-lg md:hidden">
          <nav className="flex flex-col space-y-3">
            {LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-3 text-sm font-semibold text-[#142546] hover:text-[#FF9800]"
                >
                  <Icon className="h-4 w-4 text-[#FF9800]" />
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}

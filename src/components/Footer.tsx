"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, CheckCircle2 } from "lucide-react";
import { OFFICES } from "@/data/properties";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="bg-[#142546] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xs bg-[#FF9800] font-editorial text-xl font-bold text-[#142546]">
                V
              </div>
              <div>
                <span className="font-editorial block text-xl font-bold uppercase tracking-wide text-white">
                  VERVE ESTATES
                </span>
                <span className="block text-xs font-semibold text-[#FF9800]">
                  Your reliable real estate partner
                </span>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Architectural real estate brokerage representing coastal villas,
              skyline penthouses, and alpine estates across North America.
            </p>
          </div>

          {/* Contact Info Column */}
          <div className="lg:col-span-3">
            <h4 className="font-editorial text-base font-bold uppercase tracking-wider text-white">
              Contact Info
            </h4>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#FF9800]" />
                <div>
                  <p className="font-semibold text-white">{OFFICES[0].phone}</p>
                  <p className="text-xs text-slate-400">{OFFICES[1].phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#FF9800]" />
                <span>{OFFICES[0].email}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF9800]" />
                <span>{OFFICES[0].address}</span>
              </div>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <h4 className="font-editorial text-base font-bold uppercase tracking-wider text-white">
              Our Services
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/properties" className="transition hover:text-[#FF9800]">
                  Exclusive Listings
                </Link>
              </li>
              <li>
                <Link href="/agents" className="transition hover:text-[#FF9800]">
                  Senior Brokerage Advisors
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-[#FF9800]">
                  Architectural Advisory
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-[#FF9800]">
                  Private Consultation
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Column (Signature Seven Corporate Footer) */}
          <div className="lg:col-span-3">
            <h4 className="font-editorial text-base font-bold uppercase tracking-wider text-white">
              Newsletter Signup
            </h4>
            {subscribed ? (
              <div className="mt-4 flex items-center gap-2 rounded-xs bg-white/10 p-3 text-xs text-white">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF9800]" />
                Subscribed to monthly market briefings.
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email.trim()) setSubscribed(true);
                }}
                className="mt-4 space-y-2.5"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your Email"
                  className="h-10 w-full rounded-xs bg-white px-3 text-sm text-[#142546] outline-none"
                />
                <button
                  type="submit"
                  className="h-10 w-full rounded-xs bg-[#FF9800] text-xs font-bold uppercase tracking-widest text-[#142546] transition hover:bg-[#e68900]"
                >
                  Sign Me Up
                </button>
              </form>
            )}
            <p className="mt-3 text-xs text-slate-400">
              Sign up to our monthly market report for private listings and architectural insights.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#0E1C36]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <span>© 2026 Verve Estates (Portfolio Demo). All rights reserved.</span>
          <div className="flex gap-5">
            <Link href="/about" className="hover:text-white">About</Link>
            <Link href="/contact" className="hover:text-white">Privacy &amp; Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

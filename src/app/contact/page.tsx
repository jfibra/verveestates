"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, CheckCircle2 } from "lucide-react";
import { OFFICES } from "@/data/properties";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div>
      <section className="bg-[#142546] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold uppercase tracking-widest text-[#FF9800]">
            <Link href="/" className="hover:underline">Home</Link> / Contact
          </div>
          <h1 className="mt-2 font-editorial text-4xl font-bold uppercase sm:text-5xl">
            Begin a Confidential Conversation
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
            Connect with our partners regarding off-market acquisitions,
            private property valuations, or architectural representation.
          </p>
        </div>
      </section>

      <section className="bg-[#F5F7FA] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              {OFFICES.map((office) => (
                <div
                  key={office.city}
                  className="rounded-sm border border-slate-200 bg-white p-6"
                >
                  <h2 className="font-editorial text-2xl font-bold uppercase text-[#142546]">
                    {office.city}
                  </h2>
                  <p className="mt-2 flex items-start gap-2.5 text-sm text-[#66676F]">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF9800]" />
                    {office.address}
                  </p>
                  <p className="mt-1.5 flex items-center gap-2.5 text-sm font-semibold text-[#142546]">
                    <Phone className="h-4 w-4 text-[#FF9800]" />
                    {office.phone}
                  </p>
                  <p className="mt-1 flex items-center gap-2.5 text-xs text-[#66676F]">
                    <Mail className="h-3.5 w-3.5 text-[#FF9800]" />
                    {office.email}
                  </p>
                </div>
              ))}
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-sm border border-slate-200 bg-white p-8 shadow-xs sm:p-10">
                <h2 className="font-editorial text-3xl font-bold uppercase text-[#142546]">
                  Private Inquiry Form
                </h2>
                <p className="mt-2 text-xs text-[#66676F]">
                  Portfolio demo form — submissions are simulated locally.
                </p>

                {submitted ? (
                  <div className="mt-8 rounded-xs border border-[#FF9800]/50 bg-[#F5F7FA] p-8 text-center">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-[#FF9800]" />
                    <h3 className="mt-3 font-editorial text-2xl font-bold uppercase text-[#142546]">
                      Inquiry Submitted
                    </h3>
                    <p className="mt-2 text-sm text-[#66676F]">
                      Thank you. A Verve Estates Managing Partner would respond
                      within one business day.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-6 rounded-xs bg-[#142546] px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-white"
                    >
                      New Inquiry
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                    className="mt-7 space-y-4"
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <input
                        type="text"
                        required
                        placeholder="Full Name *"
                        className="h-12 w-full rounded-xs border border-slate-200 bg-[#F5F7FA] px-4 text-sm text-[#142546] outline-none focus:border-[#FF9800] focus:bg-white"
                      />
                      <input
                        type="email"
                        required
                        placeholder="Email Address *"
                        className="h-12 w-full rounded-xs border border-slate-200 bg-[#F5F7FA] px-4 text-sm text-[#142546] outline-none focus:border-[#FF9800] focus:bg-white"
                      />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <input
                        type="tel"
                        placeholder="Phone Number"
                        className="h-12 w-full rounded-xs border border-slate-200 bg-[#F5F7FA] px-4 text-sm text-[#142546] outline-none focus:border-[#FF9800] focus:bg-white"
                      />
                      <select className="h-12 w-full rounded-xs border border-slate-200 bg-[#F5F7FA] px-4 text-sm text-[#142546] outline-none focus:border-[#FF9800] focus:bg-white">
                        <option>Buying a Residence</option>
                        <option>Privately Listing a Property</option>
                        <option>Off-Market Advisory</option>
                      </select>
                    </div>
                    <textarea
                      rows={5}
                      required
                      placeholder="Share your preferred location, architectural criteria, or property details..."
                      className="w-full rounded-xs border border-slate-200 bg-[#F5F7FA] p-4 text-sm text-[#142546] outline-none focus:border-[#FF9800] focus:bg-white"
                    />
                    <button
                      type="submit"
                      className="h-12 w-full rounded-xs bg-[#FF9800] text-xs font-bold uppercase tracking-widest text-[#142546] transition hover:bg-[#e68900]"
                    >
                      Submit Confidential Inquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

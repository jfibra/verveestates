"use client";

import React, { useState } from "react";
import { MapPin, Phone, Mail, CheckCircle2 } from "lucide-react";
import { OFFICES } from "@/data/properties";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B8965A]">
              Private Offices
            </span>
            <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#141413] sm:text-5xl">
              Begin a Confidential Conversation
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#5A5751]">
              Connect with our partners regarding off-market acquisitions,
              private property valuations, or architectural representation.
            </p>

            <div className="mt-8 space-y-5">
              {OFFICES.map((office) => (
                <div
                  key={office.city}
                  className="rounded-2xl border border-[#EAE5DC] bg-white p-5"
                >
                  <h2 className="font-editorial text-2xl font-semibold text-[#141413]">
                    {office.city}
                  </h2>
                  <p className="mt-2 flex items-start gap-2 text-sm text-[#5A5751]">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B8965A]" />
                    {office.address}
                  </p>
                  <p className="mt-1.5 flex items-center gap-2 text-sm text-[#141413]">
                    <Phone className="h-4 w-4 text-[#B8965A]" />
                    {office.phone}
                  </p>
                  <p className="mt-1 flex items-center gap-2 text-xs text-[#5A5751]">
                    <Mail className="h-3.5 w-3.5 text-[#B8965A]" />
                    {office.email}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#EAE5DC] bg-white p-8 shadow-xs sm:p-10">
              <h2 className="font-editorial text-3xl font-semibold text-[#141413]">
                Private Inquiry Form
              </h2>
              <p className="mt-2 text-xs text-[#5A5751]">
                Portfolio demo form — submissions are simulated locally.
              </p>

              {submitted ? (
                <div className="mt-8 rounded-2xl border border-[#B8965A]/40 bg-[#FAF8F5] p-8 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#B8965A]" />
                  <h3 className="mt-3 font-editorial text-2xl font-semibold text-[#141413]">
                    Inquiry Submitted
                  </h3>
                  <p className="mt-2 text-sm text-[#5A5751]">
                    Thank you. A Verve Estates Managing Partner would respond
                    within one business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded-full bg-[#141413] px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-white"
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
                      className="h-12 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B8965A]"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email Address *"
                      className="h-12 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B8965A]"
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      className="h-12 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B8965A]"
                    />
                    <select className="h-12 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B8965A]">
                      <option>Buying a Residence</option>
                      <option>Privately Listing a Property</option>
                      <option>Off-Market Advisory</option>
                    </select>
                  </div>
                  <textarea
                    rows={5}
                    required
                    placeholder="Share your preferred location, architectural criteria, or property details..."
                    className="w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] p-4 text-sm outline-none focus:border-[#B8965A]"
                  />
                  <button
                    type="submit"
                    className="h-12 w-full rounded-full bg-[#141413] text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF8F5] transition hover:bg-[#B8965A]"
                  >
                    Submit Confidential Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

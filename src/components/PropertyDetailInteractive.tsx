"use client";

import React, { useState } from "react";
import { Heart, Calculator, CheckCircle2, Calendar } from "lucide-react";
import type { Property, Agent } from "@/data/properties";
import { useFavorites } from "./FavoritesContext";

export function PropertyDetailInteractive({
  property,
  agent,
}: {
  property: Property;
  agent: Agent;
}) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(property.id);

  const [activeImg, setActiveImg] = useState(property.image);
  const [downPct, setDownPct] = useState(25);
  const [rate, setRate] = useState(6.25);
  const [years, setYears] = useState(30);
  const [sent, setSent] = useState(false);

  const principal = property.price * (1 - downPct / 100);
  const monthlyRate = rate / 100 / 12;
  const n = years * 12;
  const monthlyPayment =
    monthlyRate > 0
      ? (principal * (monthlyRate * Math.pow(1 + monthlyRate, n))) /
        (Math.pow(1 + monthlyRate, n) - 1)
      : principal / n;

  return (
    <div className="space-y-12">
      {/* Gallery */}
      <div className="space-y-4">
        <div className="relative overflow-hidden rounded-sm border border-slate-200 bg-slate-100">
          <img
            src={activeImg}
            alt={property.title}
            className="h-[400px] w-full object-cover sm:h-[520px]"
          />
          <button
            type="button"
            onClick={() => toggleFavorite(property.id)}
            className={`absolute top-5 right-5 inline-flex items-center gap-2 rounded-xs px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
              saved
                ? "bg-[#FF9800] text-[#142546]"
                : "bg-[#142546]/85 text-white hover:bg-[#FF9800] hover:text-[#142546]"
            }`}
          >
            <Heart className={`h-4 w-4 ${saved ? "fill-[#142546]" : ""}`} />
            {saved ? "Saved" : "Save Residence"}
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {property.gallery.map((img, i) => (
            <button
              key={img + i}
              type="button"
              onClick={() => setActiveImg(img)}
              className={`overflow-hidden rounded-xs border-2 transition ${
                activeImg === img
                  ? "border-[#FF9800]"
                  : "border-transparent opacity-75 hover:opacity-100"
              }`}
            >
              <img
                src={img}
                alt={`${property.title} view ${i + 1}`}
                className="h-24 w-full object-cover sm:h-32"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Mortgage Calculator + Advisor Viewing Form */}
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="rounded-sm border border-slate-200 bg-white p-7 lg:col-span-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#FF9800]">
            <Calculator className="h-4 w-4" />
            Financing Estimator (Demo)
          </div>
          <h3 className="mt-2 font-editorial text-3xl font-bold uppercase text-[#142546]">
            Estimated Monthly Payment
          </h3>

          <div className="mt-5 rounded-xs bg-[#142546] p-6 text-white">
            <div className="text-xs font-semibold uppercase tracking-widest text-slate-300">
              Principal &amp; Interest
            </div>
            <div className="mt-1 font-editorial text-4xl font-bold text-[#FF9800]">
              ${Math.round(monthlyPayment).toLocaleString()}
              <span className="text-base font-normal text-slate-300"> / mo</span>
            </div>
            <div className="mt-2 text-xs text-slate-300">
              Down Payment ({downPct}%): $
              {Math.round(property.price * (downPct / 100)).toLocaleString()}
            </div>
          </div>

          <div className="mt-6 space-y-4 text-sm">
            <div>
              <div className="flex justify-between font-semibold text-[#142546]">
                <span>Down Payment</span>
                <span>{downPct}%</span>
              </div>
              <input
                type="range"
                min={10}
                max={60}
                step={5}
                value={downPct}
                onChange={(e) => setDownPct(Number(e.target.value))}
                className="mt-2 w-full accent-[#FF9800]"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#66676F]">
                  Interest Rate (%)
                </label>
                <input
                  type="number"
                  step="0.125"
                  min={2}
                  max={12}
                  value={rate}
                  onChange={(e) => setRate(Number(e.target.value))}
                  className="mt-1.5 h-11 w-full rounded-xs border border-slate-200 bg-[#F5F7FA] px-3 text-sm font-semibold text-[#142546] outline-none focus:border-[#FF9800] focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#66676F]">
                  Term
                </label>
                <select
                  value={years}
                  onChange={(e) => setYears(Number(e.target.value))}
                  className="mt-1.5 h-11 w-full rounded-xs border border-slate-200 bg-[#F5F7FA] px-3 text-sm font-semibold text-[#142546] outline-none focus:border-[#FF9800] focus:bg-white"
                >
                  <option value={15}>15 Years</option>
                  <option value={30}>30 Years</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Private Viewing Request */}
        <div className="rounded-sm border border-slate-200 bg-white p-7 lg:col-span-6">
          <div className="flex items-center gap-4 border-b border-slate-200 pb-5">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#142546] font-editorial text-xl font-bold text-[#FF9800]">
              {agent.initials}
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#FF9800]">
                Listing Advisor
              </div>
              <div className="font-editorial text-2xl font-bold uppercase text-[#142546]">
                {agent.name}
              </div>
              <div className="text-xs text-[#66676F]">
                {agent.office} • {agent.phone}
              </div>
            </div>
          </div>

          {sent ? (
            <div className="mt-6 rounded-xs border border-[#FF9800]/50 bg-[#F5F7FA] p-6 text-center">
              <CheckCircle2 className="mx-auto h-9 w-9 text-[#FF9800]" />
              <h4 className="mt-3 font-editorial text-2xl font-bold uppercase text-[#142546]">
                Private Viewing Requested
              </h4>
              <p className="mt-1.5 text-sm text-[#66676F]">
                Demo confirmation: {agent.name} would contact you shortly to
                arrange your private tour of {property.title}.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-5 rounded-xs bg-[#142546] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="mt-6 space-y-3.5"
            >
              <input
                type="text"
                required
                placeholder="Your Full Name *"
                className="h-11 w-full rounded-xs border border-slate-200 bg-[#F5F7FA] px-4 text-sm text-[#142546] outline-none focus:border-[#FF9800] focus:bg-white"
              />
              <div className="grid gap-3.5 sm:grid-cols-2">
                <input
                  type="email"
                  required
                  placeholder="Email Address *"
                  className="h-11 w-full rounded-xs border border-slate-200 bg-[#F5F7FA] px-4 text-sm text-[#142546] outline-none focus:border-[#FF9800] focus:bg-white"
                />
                <input
                  type="date"
                  required
                  className="h-11 w-full rounded-xs border border-slate-200 bg-[#F5F7FA] px-4 text-sm text-[#142546] outline-none focus:border-[#FF9800] focus:bg-white"
                />
              </div>
              <textarea
                rows={3}
                defaultValue={`I would like to schedule a private viewing for ${property.title}.`}
                className="w-full rounded-xs border border-slate-200 bg-[#F5F7FA] p-4 text-sm text-[#142546] outline-none focus:border-[#FF9800] focus:bg-white"
              />
              <button
                type="submit"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xs bg-[#FF9800] text-xs font-bold uppercase tracking-widest text-[#142546] transition hover:bg-[#e68900]"
              >
                <Calendar className="h-4 w-4" />
                Request Private Viewing
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

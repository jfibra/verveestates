"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";

export function HeroSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (type !== "All") params.set("type", type);
    router.push(`/properties${params.toString() ? `?${params.toString()}` : ""}`);
  };

  return (
    <form
      onSubmit={handleSearch}
      className="mt-9 grid gap-3 rounded-sm border border-white/15 bg-white p-3 text-[#142546] shadow-2xl sm:grid-cols-12"
    >
      <div className="relative sm:col-span-6">
        <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by city, residence, or region (e.g. Malibu, Tribeca, Aspen)..."
          className="h-12 w-full rounded-xs border border-slate-200 bg-[#F5F7FA] pr-4 pl-10 text-sm text-[#142546] outline-none focus:border-[#FF9800] focus:bg-white"
        />
      </div>

      <div className="relative sm:col-span-3">
        <SlidersHorizontal className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="h-12 w-full appearance-none rounded-xs border border-slate-200 bg-[#F5F7FA] pr-4 pl-10 text-sm font-semibold text-[#142546] outline-none focus:border-[#FF9800] focus:bg-white"
        >
          <option value="All">All Residences</option>
          <option value="Coastal Villa">Coastal Villa</option>
          <option value="Penthouse">Penthouse</option>
          <option value="Alpine Chalet">Alpine Chalet</option>
          <option value="Estate">Estate</option>
        </select>
      </div>

      <div className="sm:col-span-3">
        <button
          type="submit"
          className="flex h-12 w-full items-center justify-center rounded-xs bg-[#FF9800] text-xs font-bold uppercase tracking-widest text-[#142546] transition hover:bg-[#e68900]"
        >
          Explore Homes
        </button>
      </div>
    </form>
  );
}

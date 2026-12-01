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
      className="mt-10 grid gap-3 rounded-2xl border border-white/20 bg-[#FAF8F5]/95 p-3 text-[#141413] shadow-2xl backdrop-blur-md sm:grid-cols-12"
    >
      <div className="relative sm:col-span-6">
        <Search className="absolute top-1/2 left-4 h-4.5 w-4.5 -translate-y-1/2 text-[#5A5751]" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by city, residence, or region (e.g. Malibu, Tribeca, Aspen)..."
          className="h-12 w-full rounded-xl bg-white pr-4 pl-11 text-sm text-[#141413] outline-none ring-1 ring-[#EAE5DC] focus:ring-[#B8965A]"
        />
      </div>

      <div className="relative sm:col-span-3">
        <SlidersHorizontal className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#5A5751]" />
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="h-12 w-full appearance-none rounded-xl bg-white pr-4 pl-11 text-sm font-medium text-[#141413] outline-none ring-1 ring-[#EAE5DC] focus:ring-[#B8965A]"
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
          className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#141413] text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF8F5] transition hover:bg-[#B8965A]"
        >
          Explore Homes
        </button>
      </div>
    </form>
  );
}

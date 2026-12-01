"use client";

import React, { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Search, Heart } from "lucide-react";
import { PROPERTIES, type Property } from "@/data/properties";
import { PropertyCard } from "./PropertyCard";
import { useFavorites } from "./FavoritesContext";

const TYPES: Array<"All" | Property["type"]> = [
  "All",
  "Coastal Villa",
  "Penthouse",
  "Alpine Chalet",
  "Estate",
];

export function PropertiesExplorer() {
  const searchParams = useSearchParams();
  const { favorites } = useFavorites();

  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [type, setType] = useState<string>(searchParams.get("type") ?? "All");
  const [minBeds, setMinBeds] = useState<number>(0);
  const [sort, setSort] = useState<"featured" | "price-desc" | "price-asc">("featured");
  const [savedOnly, setSavedOnly] = useState(searchParams.get("saved") === "1");

  const filtered = useMemo(() => {
    const list = PROPERTIES.filter((p) => {
      if (savedOnly && !favorites.includes(p.id)) return false;
      if (type !== "All" && p.type !== type) return false;
      if (p.beds < minBeds) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          p.title.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          p.region.toLowerCase().includes(q) ||
          p.type.toLowerCase().includes(q)
        );
      }
      return true;
    });

    if (sort === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    if (sort === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    return list;
  }, [query, type, minBeds, sort, savedOnly, favorites]);

  return (
    <div>
      {/* Filter Bar */}
      <div className="rounded-2xl border border-[#EAE5DC] bg-white p-5 shadow-xs">
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="relative lg:col-span-4">
            <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5A5751]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search location, title, region..."
              className="h-11 w-full rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] pr-4 pl-10 text-sm outline-none focus:border-[#B8965A]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 lg:col-span-5">
            {TYPES.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setType(t)}
                className={`rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                  type === t
                    ? "bg-[#141413] text-[#FAF8F5]"
                    : "bg-[#FAF8F5] text-[#5A5751] hover:bg-[#EAE5DC]"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 lg:col-span-3">
            <select
              value={minBeds}
              onChange={(e) => setMinBeds(Number(e.target.value))}
              className="h-11 flex-1 rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3 text-xs font-semibold outline-none"
            >
              <option value={0}>Any Beds</option>
              <option value={3}>3+ Beds</option>
              <option value={4}>4+ Beds</option>
              <option value={5}>5+ Beds</option>
            </select>
            <select
              value={sort}
              onChange={(e) =>
                setSort(e.target.value as "featured" | "price-desc" | "price-asc")
              }
              className="h-11 flex-1 rounded-xl border border-[#EAE5DC] bg-[#FAF8F5] px-3 text-xs font-semibold outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="price-asc">Price: Low → High</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#EAE5DC] pt-4 text-xs">
          <span className="text-[#5A5751]">
            Showing <strong className="text-[#141413]">{filtered.length}</strong> of{" "}
            {PROPERTIES.length} curated residences
          </span>

          <button
            type="button"
            onClick={() => setSavedOnly((s) => !s)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-semibold transition ${
              savedOnly
                ? "bg-[#B8965A] text-white"
                : "border border-[#EAE5DC] bg-[#FAF8F5] text-[#141413] hover:border-[#B8965A]"
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${savedOnly ? "fill-white" : ""}`} />
            Saved ({favorites.length})
          </button>
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-[#EAE5DC] bg-white p-12 text-center">
          <p className="font-editorial text-2xl font-semibold text-[#141413]">
            No residences match your current filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setType("All");
              setMinBeds(0);
              setSavedOnly(false);
            }}
            className="mt-5 rounded-full bg-[#141413] px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-white hover:bg-[#B8965A]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((property, idx) => (
            <PropertyCard key={property.id} property={property} index={idx} />
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, BedDouble, Bath, Maximize2, ArrowUpRight, MapPin } from "lucide-react";
import type { Property } from "@/data/properties";
import { useFavorites } from "./FavoritesContext";

export function PropertyCard({
  property,
  index = 0,
}: {
  property: Property;
  index?: number;
}) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(property.id);

  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.25 }}
      className="group flex flex-col overflow-hidden rounded-sm border border-slate-200 bg-white transition-shadow duration-300 hover:shadow-xl"
    >
      <div className="relative h-64 overflow-hidden bg-slate-100">
        <Link href={`/properties/${property.slug}`} className="block h-full w-full">
          <img
            src={property.image}
            alt={property.title}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
        </Link>

        <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5">
          <span className="rounded-xs bg-[#142546]/90 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
            {property.status}
          </span>
          <span className="rounded-xs bg-[#FF9800] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#142546]">
            {property.type}
          </span>
        </div>

        <button
          type="button"
          onClick={() => toggleFavorite(property.id)}
          aria-label={saved ? "Remove from saved" : "Save property"}
          className={`absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-xs transition ${
            saved
              ? "bg-[#FF9800] text-[#142546]"
              : "bg-[#142546]/75 text-white hover:bg-[#FF9800] hover:text-[#142546]"
          }`}
        >
          <Heart className={`h-4 w-4 ${saved ? "fill-[#142546]" : ""}`} />
        </button>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#142546]/80 to-transparent" />
        <div className="absolute bottom-3.5 left-4 font-editorial text-2xl font-bold text-white">
          {property.priceFormatted}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FF9800]">
            <MapPin className="h-3.5 w-3.5" />
            {property.location}
          </p>
          <h3 className="mt-1.5 font-editorial text-2xl font-bold uppercase text-[#142546] transition group-hover:text-[#FF9800]">
            <Link href={`/properties/${property.slug}`}>{property.title}</Link>
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#66676F]">
            {property.description}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-[#66676F]">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 font-semibold text-[#142546]">
              <BedDouble className="h-4 w-4 text-[#FF9800]" />
              {property.beds} Beds
            </span>
            <span className="flex items-center gap-1.5 font-semibold text-[#142546]">
              <Bath className="h-4 w-4 text-[#FF9800]" />
              {property.baths} Baths
            </span>
            <span className="flex items-center gap-1.5 font-semibold text-[#142546]">
              <Maximize2 className="h-3.5 w-3.5 text-[#FF9800]" />
              {property.sqft.toLocaleString()} sf
            </span>
          </div>
          <Link
            href={`/properties/${property.slug}`}
            aria-label={`View ${property.title}`}
            className="flex h-8 w-8 items-center justify-center rounded-xs border border-slate-200 text-[#142546] transition group-hover:border-[#142546] group-hover:bg-[#142546] group-hover:text-white"
          >
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#EAE5DC] bg-white transition-shadow duration-300 hover:shadow-2xl"
    >
      <div className="relative h-72 overflow-hidden">
        <Link href={`/properties/${property.slug}`} className="block h-full w-full">
          <img
            src={property.image}
            alt={property.title}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
        </Link>

        <div className="absolute top-4 left-4 flex items-center gap-2">
          <span className="rounded-full bg-[#141413]/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#FAF8F5] backdrop-blur-xs">
            {property.status}
          </span>
          <span className="rounded-full bg-[#FAF8F5]/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#141413]">
            {property.type}
          </span>
        </div>

        <button
          type="button"
          onClick={() => toggleFavorite(property.id)}
          aria-label={saved ? "Remove from saved" : "Save property"}
          className={`absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-xs transition ${
            saved
              ? "bg-[#B8965A] text-white"
              : "bg-[#141413]/55 text-white hover:bg-[#B8965A]"
          }`}
        >
          <Heart className={`h-4.5 w-4.5 ${saved ? "fill-white" : ""}`} />
        </button>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#141413]/65 to-transparent" />
        <div className="absolute bottom-4 left-4 font-editorial text-2xl font-semibold text-white">
          {property.priceFormatted}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-[#B8965A]">
            <MapPin className="h-3.5 w-3.5" />
            {property.location}
          </p>
          <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#141413] transition group-hover:text-[#B8965A]">
            <Link href={`/properties/${property.slug}`}>{property.title}</Link>
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#5A5751]">
            {property.description}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-[#EAE5DC] pt-4 text-xs text-[#5A5751]">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 font-medium text-[#141413]">
              <BedDouble className="h-4 w-4 text-[#B8965A]" />
              {property.beds} Beds
            </span>
            <span className="flex items-center gap-1.5 font-medium text-[#141413]">
              <Bath className="h-4 w-4 text-[#B8965A]" />
              {property.baths} Baths
            </span>
            <span className="flex items-center gap-1.5 font-medium text-[#141413]">
              <Maximize2 className="h-3.5 w-3.5 text-[#B8965A]" />
              {property.sqft.toLocaleString()} sf
            </span>
          </div>
          <Link
            href={`/properties/${property.slug}`}
            aria-label={`View ${property.title}`}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#EAE5DC] text-[#141413] transition group-hover:border-[#141413] group-hover:bg-[#141413] group-hover:text-white"
          >
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

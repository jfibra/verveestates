import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BedDouble, Bath, Maximize2, MapPin, Check } from "lucide-react";
import { PROPERTIES, AGENTS } from "@/data/properties";
import { PropertyDetailInteractive } from "@/components/PropertyDetailInteractive";

export function generateStaticParams() {
  return PROPERTIES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = PROPERTIES.find((p) => p.slug === slug);
  return { title: property ? property.title : "Residence" };
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = PROPERTIES.find((p) => p.slug === slug);
  if (!property) notFound();

  const agent = AGENTS.find((a) => a.id === property.agentId) ?? AGENTS[0];

  return (
    <div className="pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/properties"
          className="mb-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#5A5751] hover:text-[#141413]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to All Properties
        </Link>

        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#EAE5DC] pb-8 md:flex-row md:items-end">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#B8965A]">
              <MapPin className="h-3.5 w-3.5" />
              {property.location} • {property.type}
            </p>
            <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#141413] sm:text-5xl">
              {property.title}
            </h1>
          </div>
          <div className="text-left md:text-right">
            <div className="font-editorial text-4xl font-semibold text-[#141413]">
              {property.priceFormatted}
            </div>
            <div className="mt-1 text-xs uppercase tracking-widest text-[#5A5751]">
              Built {property.yearBuilt} • {property.lotSize}
            </div>
          </div>
        </div>

        {/* Spec Strip */}
        <div className="mb-10 grid grid-cols-3 gap-4 rounded-2xl border border-[#EAE5DC] bg-white p-5 sm:grid-cols-5">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-widest text-[#5A5751]">
              Bedrooms
            </div>
            <div className="mt-1 flex items-center gap-2 font-editorial text-2xl font-semibold text-[#141413]">
              <BedDouble className="h-4.5 w-4.5 text-[#B8965A]" />
              {property.beds}
            </div>
          </div>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-widest text-[#5A5751]">
              Bathrooms
            </div>
            <div className="mt-1 flex items-center gap-2 font-editorial text-2xl font-semibold text-[#141413]">
              <Bath className="h-4.5 w-4.5 text-[#B8965A]" />
              {property.baths}
            </div>
          </div>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-widest text-[#5A5751]">
              Interior Area
            </div>
            <div className="mt-1 flex items-center gap-2 font-editorial text-2xl font-semibold text-[#141413]">
              <Maximize2 className="h-4 w-4 text-[#B8965A]" />
              {property.sqft.toLocaleString()} sf
            </div>
          </div>
          <div className="hidden sm:block">
            <div className="text-[11px] font-semibold uppercase tracking-widest text-[#5A5751]">
              Lot / Terrace
            </div>
            <div className="mt-1 font-editorial text-2xl font-semibold text-[#141413]">
              {property.lotSize}
            </div>
          </div>
          <div className="hidden sm:block">
            <div className="text-[11px] font-semibold uppercase tracking-widest text-[#5A5751]">
              Status
            </div>
            <div className="mt-1 font-editorial text-2xl font-semibold text-[#B8965A]">
              {property.status}
            </div>
          </div>
        </div>

        {/* Overview & Highlights */}
        <div className="mb-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-editorial text-3xl font-semibold text-[#141413]">
              Architectural Overview
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5A5751]">
              {property.description}
            </p>
          </div>
          <div className="rounded-2xl border border-[#EAE5DC] bg-white p-6 lg:col-span-5">
            <h3 className="font-editorial text-2xl font-semibold text-[#141413]">
              Signature Features
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#141413]">
              {property.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-[#B8965A]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <PropertyDetailInteractive property={property} agent={agent} />
      </div>
    </div>
  );
}

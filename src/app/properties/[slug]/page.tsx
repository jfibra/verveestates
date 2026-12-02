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
    <div>
      {/* Corporate Header Strip */}
      <section className="bg-[#142546] py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#FF9800] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All Properties
          </Link>

          <div className="mt-4 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-[#FF9800]" />
                {property.location} • {property.type}
              </p>
              <h1 className="mt-1.5 font-editorial text-4xl font-bold uppercase sm:text-5xl">
                {property.title}
              </h1>
            </div>
            <div className="text-left md:text-right">
              <div className="font-editorial text-4xl font-bold text-[#FF9800]">
                {property.priceFormatted}
              </div>
              <div className="mt-1 text-xs uppercase tracking-widest text-slate-300">
                Built {property.yearBuilt} • {property.lotSize}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F7FA] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Spec Strip */}
          <div className="mb-10 grid grid-cols-3 gap-4 rounded-sm border border-slate-200 bg-white p-6 sm:grid-cols-5">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#66676F]">
                Bedrooms
              </div>
              <div className="mt-1 flex items-center gap-2 font-editorial text-2xl font-bold text-[#142546]">
                <BedDouble className="h-4.5 w-4.5 text-[#FF9800]" />
                {property.beds}
              </div>
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#66676F]">
                Bathrooms
              </div>
              <div className="mt-1 flex items-center gap-2 font-editorial text-2xl font-bold text-[#142546]">
                <Bath className="h-4.5 w-4.5 text-[#FF9800]" />
                {property.baths}
              </div>
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#66676F]">
                Interior Area
              </div>
              <div className="mt-1 flex items-center gap-2 font-editorial text-2xl font-bold text-[#142546]">
                <Maximize2 className="h-4 w-4 text-[#FF9800]" />
                {property.sqft.toLocaleString()} sf
              </div>
            </div>
            <div className="hidden sm:block">
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#66676F]">
                Lot / Terrace
              </div>
              <div className="mt-1 font-editorial text-2xl font-bold text-[#142546]">
                {property.lotSize}
              </div>
            </div>
            <div className="hidden sm:block">
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#66676F]">
                Status
              </div>
              <div className="mt-1 font-editorial text-2xl font-bold text-[#FF9800]">
                {property.status}
              </div>
            </div>
          </div>

          {/* Overview & Highlights */}
          <div className="mb-12 grid gap-8 lg:grid-cols-12">
            <div className="rounded-sm border border-slate-200 bg-white p-7 lg:col-span-7">
              <h2 className="font-editorial text-3xl font-bold uppercase text-[#142546]">
                Architectural Overview
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#66676F]">
                {property.description}
              </p>
            </div>
            <div className="rounded-sm border border-slate-200 bg-white p-7 lg:col-span-5">
              <h3 className="font-editorial text-2xl font-bold uppercase text-[#142546]">
                Signature Features
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#142546]">
                {property.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#FF9800]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <PropertyDetailInteractive property={property} agent={agent} />
        </div>
      </section>
    </div>
  );
}

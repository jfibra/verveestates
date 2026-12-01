import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Verve Estates",
};

export default function AboutPage() {
  return (
    <div className="pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B8965A]">
              Our Philosophy
            </span>
            <h1 className="mt-2 font-editorial text-4xl leading-tight font-semibold text-[#141413] sm:text-5xl">
              Architecture Deserves Representation as Thoughtful as Its Design
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#5A5751]">
              Founded as an independent boutique advisory, Verve Estates focuses
              exclusively on properties of lasting architectural merit—from
              cantilevered coastal villas to historic Manhattan loft penthouses.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#5A5751]">
              Every residence we represent receives bespoke editorial curation,
              private collector outreach, and analytical valuation support.
            </p>
            <Link
              href="/properties"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#141413] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#B8965A]"
            >
              Explore Our Listings
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="overflow-hidden rounded-2xl lg:col-span-6">
            <img
              src="/images/property-courtyard.jpg"
              alt="Verve Estates Architecture"
              className="h-[460px] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

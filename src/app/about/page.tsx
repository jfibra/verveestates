import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Building2, Award } from "lucide-react";

export const metadata: Metadata = {
  title: "About Verve Estates",
};

export default function AboutPage() {
  return (
    <div>
      <section className="bg-[#142546] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold uppercase tracking-widest text-[#FF9800]">
            <Link href="/" className="hover:underline">Home</Link> / About Us
          </div>
          <h1 className="mt-2 font-editorial text-4xl font-bold uppercase sm:text-5xl">
            About Verve Estates
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
            Institutional brokerage rigor paired with architectural stewardship across North America.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#FF9800]">
                Our Philosophy
              </span>
              <h2 className="mt-2 font-editorial text-3xl leading-tight font-bold uppercase text-[#142546] sm:text-4xl">
                Architecture Deserves Representation as Thoughtful as Its Design
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#66676F]">
                Founded as an independent boutique advisory, Verve Estates focuses
                exclusively on properties of lasting architectural merit—from
                cantilevered coastal villas to historic Manhattan loft penthouses.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#66676F]">
                Every residence we represent receives bespoke editorial curation,
                private collector outreach, and analytical valuation support.
              </p>
              <Link
                href="/properties"
                className="mt-8 inline-flex items-center gap-2 rounded-xs bg-[#FF9800] px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-[#142546] transition hover:bg-[#e68900]"
              >
                Explore Our Listings
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="overflow-hidden rounded-sm border border-slate-200 lg:col-span-6">
              <img
                src="/images/property-courtyard.jpg"
                alt="Verve Estates Architecture"
                className="h-[440px] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-[#F5F7FA] py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          {[
            { icon: Building2, title: "$2.4B+ Closed Volume", desc: "Verified transactions across coastal, metropolitan, and alpine architectural residences." },
            { icon: ShieldCheck, title: "Private Off-Market Desk", desc: "Confidential representation for family offices and discerning property collectors." },
            { icon: Award, title: "25+ Years Track Record", desc: "Senior partners averaging two decades of luxury brokerage and valuation expertise." },
          ].map((pillar) => (
            <div key={pillar.title} className="rounded-sm border border-slate-200 bg-white p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FF9800] text-white">
                <pillar.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-editorial text-xl font-bold uppercase text-[#142546]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#66676F]">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

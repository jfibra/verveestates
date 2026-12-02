import Link from "next/link";
import { Calendar, UserCheck, Lightbulb, DollarSign, ArrowRight } from "lucide-react";
import { PROPERTIES, AGENTS } from "@/data/properties";
import { HeroSearch } from "@/components/HeroSearch";
import { PropertyCard } from "@/components/PropertyCard";

const HIGHLIGHTS = [
  {
    icon: Calendar,
    title: "25+ Years Advisory",
    desc: "Proven brokerage track record across luxury coastal, urban, and alpine markets.",
  },
  {
    icon: UserCheck,
    title: "Dedicated Partners",
    desc: "Direct senior representation from private tour to closing table.",
  },
  {
    icon: Lightbulb,
    title: "Architectural Insight",
    desc: "Structural, zoning, and valuation due diligence on every residence.",
  },
  {
    icon: DollarSign,
    title: "$2.4B+ Closed Volume",
    desc: "Discreet off-market placements and transparent financial advisory.",
  },
];

const REASONS = [
  {
    num: "1",
    title: "25+ years of institutional brokerage",
    desc: "Decades of verified closings across Malibu, Manhattan, Aspen, and Montecito with full legal and engineering diligence.",
  },
  {
    num: "2",
    title: "Best architectural specialists",
    desc: "Our partners hold backgrounds in architecture, private wealth management, and coastal land-use regulation.",
  },
  {
    num: "3",
    title: "Fast & discreet off-market access",
    desc: "Direct access to pocket listings and private family-office portfolios before properties reach public exchanges.",
  },
  {
    num: "4",
    title: "Transparent valuation & terms",
    desc: "Data-backed comparable modeling and clear advisory structures with zero hidden transaction friction.",
  },
  {
    num: "5",
    title: "Dedicated closing team",
    desc: "Seamless coordination with estate attorneys, inspectors, and international private banking desks.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Full-Width Hero matching The7 Elementor Corporate */}
      <section className="relative overflow-hidden bg-[#142546] py-20 lg:py-28">
        <img
          src="/images/hero-villa.jpg"
          alt="Verve Estates Architectural Residence"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#142546]/92 via-[#142546]/72 to-[#142546]/45" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-xs bg-[#FF9800] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#142546]">
              Architectural Real Estate Advisory
            </span>
            <h1 className="mt-4 font-editorial text-4xl leading-tight font-bold uppercase text-white sm:text-5xl lg:text-6xl">
              Exclusive Residences Built With Lasting Value
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200">
              Representing extraordinary coastal villas, Manhattan penthouses,
              and Aspen chalets with institutional rigor and private discretion.
            </p>
          </div>
          <div className="max-w-4xl">
            <HeroSearch />
          </div>
        </div>
      </section>

      {/* Signature 4 Circular Amber Icon Highlights (The7 Elementor Corporate) */}
      <section className="border-b border-slate-200 bg-[#F5F7FA] py-14">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 text-center sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {HIGHLIGHTS.map((item) => (
            <div key={item.title} className="flex flex-col items-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FF9800] text-white shadow-sm">
                <item.icon className="h-6 w-6" />
              </div>
              <h2 className="mt-4 font-editorial text-lg font-bold uppercase tracking-wide text-[#142546]">
                {item.title}
              </h2>
              <p className="mt-2 max-w-[260px] text-sm leading-relaxed text-[#66676F]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Welcome / Curated Properties Grid */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#FF9800]">
                Featured Portfolio
              </span>
              <h2 className="mt-1 font-editorial text-3xl font-bold uppercase text-[#142546] sm:text-4xl">
                Welcome to Verve Estates
              </h2>
            </div>
            <Link
              href="/properties"
              className="inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-[#FF9800] transition hover:text-[#142546]"
            >
              View All Listings <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {PROPERTIES.map((property, idx) => (
              <PropertyCard key={property.id} property={property} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Full-Width Deep Navy Consultation CTA Banner (Signature Seven Corporate Section) */}
      <section className="bg-[#142546] py-16 text-center">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#FF9800]">
            Don&apos;t know which residence fits your portfolio?
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-bold text-white sm:text-4xl">
            Get free first advisory consultation now!
          </h2>
          <div className="mt-7">
            <Link
              href="/contact"
              className="inline-block rounded-xs bg-[#FF9800] px-8 py-3.5 text-xs font-bold uppercase tracking-widest text-[#142546] transition hover:bg-[#e68900]"
            >
              Book Your Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* WHY WE ARE THE BEST — Numbered 1-5 List + Overlapping Photo Collage (Seven Corporate) */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-editorial text-3xl font-bold uppercase text-[#142546] sm:text-4xl">
              Why We Are The Best
            </h2>
            <div className="mx-auto mt-3 h-1 w-14 bg-[#FF9800]" />
          </div>

          <div className="mt-14 grid items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              {REASONS.map((r) => (
                <div key={r.num} className="flex items-start gap-5">
                  <span className="font-editorial w-8 shrink-0 text-4xl leading-none font-bold text-slate-300">
                    {r.num}
                  </span>
                  <div className="border-l border-slate-200 pl-5">
                    <h3 className="font-editorial text-lg font-bold text-[#142546]">
                      {r.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#66676F]">
                      {r.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="relative lg:col-span-6">
              <div className="ml-auto w-11/12 overflow-hidden rounded-xs shadow-lg sm:w-5/6">
                <img
                  src="/images/property-penthouse.jpg"
                  alt="Manhattan Architectural Penthouse"
                  className="h-80 w-full object-cover sm:h-96"
                />
              </div>
              <div className="-mt-24 w-2/3 overflow-hidden rounded-xs border-4 border-white shadow-xl sm:w-3/5">
                <img
                  src="/images/property-courtyard.jpg"
                  alt="Architectural Courtyard Estate"
                  className="h-52 w-full object-cover sm:h-64"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advisors Team Row */}
      <section className="border-t border-slate-200 bg-[#F5F7FA] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#FF9800]">
                Meet Our Specialists
              </span>
              <h2 className="mt-1 font-editorial text-3xl font-bold uppercase text-[#142546] sm:text-4xl">
                Senior Brokerage Advisors
              </h2>
            </div>
            <Link
              href="/agents"
              className="inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-[#FF9800] hover:text-[#142546]"
            >
              Full Directory <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {AGENTS.map((agent) => (
              <div
                key={agent.id}
                className="flex flex-col justify-between rounded-sm border border-slate-200 bg-white p-6 transition hover:border-[#FF9800] hover:shadow-md"
              >
                <div>
                  <div className="flex h-13 w-13 items-center justify-center rounded-full bg-[#142546] font-editorial text-lg font-bold text-[#FF9800]">
                    {agent.initials}
                  </div>
                  <h3 className="mt-4 font-editorial text-xl font-bold uppercase text-[#142546]">
                    {agent.name}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#FF9800]">
                    {agent.specialty}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#66676F]">
                    {agent.bio}
                  </p>
                </div>
                <div className="mt-5 border-t border-slate-100 pt-3 text-xs font-semibold text-[#142546]">
                  {agent.volume} • {agent.office}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

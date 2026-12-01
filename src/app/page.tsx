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

export default function HomePage() {
  return (
    <>
      {/* Full-Width Hero matching The7 Elementor Corporate */}
      <section className="relative overflow-hidden bg-[#142546] py-20 lg:py-28">
        <img
          src="/images/hero-villa.jpg"
          alt="Verve Estates Architectural Residence"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#142546]/92 via-[#142546]/72 to-[#142546]/40" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded bg-[#FF9800] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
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

      {/* Signature 4 Circular Orange Icon Highlights (The7 Elementor Corporate) */}
      <section className="border-b border-slate-200 bg-[#F5F7FA] py-14">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 text-center sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {HIGHLIGHTS.map((item) => (
            <div key={item.title} className="flex flex-col items-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FF9800] text-white shadow-md">
                <item.icon className="h-7 w-7" />
              </div>
              <h2 className="mt-4 font-editorial text-xl font-bold uppercase text-[#142546]">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Curated Properties Grid */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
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
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FF9800] hover:text-[#142546]"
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

      {/* Advisors Team Row */}
      <section className="border-t border-slate-200 bg-[#F5F7FA] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#FF9800]">
                Meet Our Specialists
              </span>
              <h2 className="mt-1 font-editorial text-3xl font-bold uppercase text-[#142546] sm:text-4xl">
                Senior Brokerage Advisors
              </h2>
            </div>
            <Link href="/agents" className="text-sm font-bold text-[#FF9800] hover:text-[#142546]">
              Full Directory →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {AGENTS.map((agent) => (
              <div key={agent.id} className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#142546] font-editorial text-xl font-bold text-[#FF9800]">
                  {agent.initials}
                </div>
                <h3 className="mt-4 font-editorial text-xl font-bold uppercase text-[#142546]">
                  {agent.name}
                </h3>
                <p className="text-xs font-semibold text-[#FF9800]">{agent.specialty}</p>
                <p className="mt-2 text-sm text-slate-600">{agent.bio}</p>
                <div className="mt-4 border-t border-slate-100 pt-3 text-xs font-semibold text-[#142546]">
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

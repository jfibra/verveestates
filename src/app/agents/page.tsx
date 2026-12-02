import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone, Globe, ArrowUpRight } from "lucide-react";
import { AGENTS } from "@/data/properties";

export const metadata: Metadata = {
  title: "Private Advisors",
};

export default function AgentsPage() {
  return (
    <div>
      <section className="bg-[#142546] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold uppercase tracking-widest text-[#FF9800]">
            <Link href="/" className="hover:underline">Home</Link> / Advisory Partners
          </div>
          <h1 className="mt-2 font-editorial text-4xl font-bold uppercase sm:text-5xl">
            Our Senior Real Estate Advisors
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
            Dedicated partners representing architectural residences across New
            York, California, and Colorado with total discretion.
          </p>
        </div>
      </section>

      <section className="bg-[#F5F7FA] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {AGENTS.map((agent) => (
              <div
                key={agent.id}
                className="flex flex-col justify-between rounded-sm border border-slate-200 bg-white p-8 shadow-xs transition hover:border-[#FF9800] hover:shadow-lg"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#142546] font-editorial text-2xl font-bold text-[#FF9800]">
                        {agent.initials}
                      </div>
                      <div>
                        <h2 className="font-editorial text-2xl font-bold uppercase text-[#142546]">
                          {agent.name}
                        </h2>
                        <p className="text-xs font-bold uppercase tracking-widest text-[#FF9800]">
                          {agent.role}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-xs bg-[#F5F7FA] px-3 py-1.5 text-xs font-bold text-[#142546]">
                      {agent.volume}
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#66676F]">
                    {agent.bio}
                  </p>

                  <div className="mt-6 space-y-2 border-t border-slate-100 pt-5 text-sm text-[#142546]">
                    <div className="flex items-center gap-2.5">
                      <Globe className="h-4 w-4 text-[#FF9800]" />
                      <span>
                        {agent.office} • {agent.languages}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 text-[#FF9800]" />
                      <span>{agent.phone}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Mail className="h-4 w-4 text-[#FF9800]" />
                      <span>{agent.email}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-7">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-xs bg-[#142546] px-6 py-3 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#FF9800] hover:text-[#142546]"
                  >
                    Request Consultation
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

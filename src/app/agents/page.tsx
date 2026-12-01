import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone, Globe, ArrowUpRight } from "lucide-react";
import { AGENTS } from "@/data/properties";

export const metadata: Metadata = {
  title: "Private Advisors",
};

export default function AgentsPage() {
  return (
    <div className="pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B8965A]">
            Advisory Partners
          </span>
          <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#141413] sm:text-5xl">
            Our Senior Real Estate Advisors
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#5A5751]">
            Dedicated partners representing architectural residences across New
            York, California, and Colorado with total discretion.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {AGENTS.map((agent) => (
            <div
              key={agent.id}
              className="flex flex-col justify-between rounded-2xl border border-[#EAE5DC] bg-white p-8 shadow-xs transition hover:shadow-xl"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#141413] font-editorial text-2xl font-semibold text-[#E5CFA6]">
                      {agent.initials}
                    </div>
                    <div>
                      <h2 className="font-editorial text-3xl font-semibold text-[#141413]">
                        {agent.name}
                      </h2>
                      <p className="text-xs font-semibold uppercase tracking-widest text-[#B8965A]">
                        {agent.role}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#FAF8F5] px-3.5 py-1.5 text-xs font-semibold text-[#141413]">
                    {agent.volume}
                  </span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#5A5751]">
                  {agent.bio}
                </p>

                <div className="mt-6 space-y-2 border-t border-[#EAE5DC] pt-5 text-sm text-[#141413]">
                  <div className="flex items-center gap-2.5">
                    <Globe className="h-4 w-4 text-[#B8965A]" />
                    <span>
                      {agent.office} • {agent.languages}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-[#B8965A]" />
                    <span>{agent.phone}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 text-[#B8965A]" />
                    <span>{agent.email}</span>
                  </div>
                </div>
              </div>

              <div className="mt-7">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#141413] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#B8965A]"
                >
                  Request Consultation
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

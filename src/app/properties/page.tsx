import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { PropertiesExplorer } from "@/components/PropertiesExplorer";

export const metadata: Metadata = {
  title: "Exclusive Properties",
};

export default function PropertiesPage() {
  return (
    <div>
      {/* Corporate Page Title Bar */}
      <section className="bg-[#142546] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold uppercase tracking-widest text-[#FF9800]">
            <Link href="/" className="hover:underline">Home</Link> / Exclusive Listings
          </div>
          <h1 className="mt-2 font-editorial text-4xl font-bold uppercase sm:text-5xl">
            Exclusive Residences
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
            Filter by architectural style, bedroom count, or search by city.
            Save favorites to compare residences privately.
          </p>
        </div>
      </section>

      <section className="bg-[#F5F7FA] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="rounded-sm border border-slate-200 bg-white p-12 text-center text-sm text-[#66676F]">
                Loading residences...
              </div>
            }
          >
            <PropertiesExplorer />
          </Suspense>
        </div>
      </section>
    </div>
  );
}

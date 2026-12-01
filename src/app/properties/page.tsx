import type { Metadata } from "next";
import { Suspense } from "react";
import { PropertiesExplorer } from "@/components/PropertiesExplorer";

export const metadata: Metadata = {
  title: "Exclusive Properties",
};

export default function PropertiesPage() {
  return (
    <div className="pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B8965A]">
            Curated Listings
          </span>
          <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#141413] sm:text-5xl">
            Exclusive Residences
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#5A5751]">
            Filter by architectural style, bedroom count, or search by city.
            Save favorites to compare residences privately.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="rounded-2xl border border-[#EAE5DC] bg-white p-12 text-center text-sm text-[#5A5751]">
              Loading residences...
            </div>
          }
        >
          <PropertiesExplorer />
        </Suspense>
      </div>
    </div>
  );
}

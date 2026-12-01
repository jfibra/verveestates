import Link from "next/link";
import { OFFICES } from "@/data/properties";

export function Footer() {
  return (
    <footer className="bg-[#142546] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FF9800] font-editorial text-xl font-bold text-white">
                V
              </div>
              <div>
                <span className="font-editorial block text-xl font-bold uppercase text-white">
                  VERVE ESTATES
                </span>
                <span className="block text-xs font-semibold text-[#FF9800]">
                  Your trusted real estate partner
                </span>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              Architectural real estate brokerage representing coastal villas,
              skyline penthouses, and alpine estates across North America.
            </p>
            <p className="mt-4 text-xs text-slate-400">
              Recreated from The7 Elementor Corporate reference — fictional demo data.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-editorial text-sm font-bold uppercase tracking-wider text-[#FF9800]">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/properties" className="hover:text-white">Exclusive Listings</Link></li>
              <li><Link href="/agents" className="hover:text-white">Senior Advisors</Link></li>
              <li><Link href="/about" className="hover:text-white">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>

          <div className="grid gap-6 sm:grid-cols-3 lg:col-span-6">
            {OFFICES.map((office) => (
              <div key={office.city}>
                <h4 className="font-editorial text-sm font-bold uppercase tracking-wider text-[#FF9800]">
                  {office.city}
                </h4>
                <p className="mt-3 text-sm text-slate-300">{office.address}</p>
                <p className="mt-2 text-sm font-semibold text-white">{office.phone}</p>
                <p className="text-xs text-slate-400">{office.email}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-slate-400">
          © 2026 Verve Estates (Demo Portfolio). All rights reserved.
        </div>
      </div>
    </footer>
  );
}

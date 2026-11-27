
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Shield,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";

const navigation = [
  { label: "Products", href: "#products" },
  { label: "XRP & XRPL", href: "#xrpl" },
  { label: "Markets", href: "#markets" },
  { label: "Security", href: "#security" },
  { label: "Insights", href: "#insights" },
  { label: "Company", href: "#company" },
];

export default function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#08111f]/85 backdrop-blur-xl">
      <div className="section-container">
        <div className="flex h-[76px] items-center justify-between gap-6">
          {/* Brand */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5"
            onClick={() => setMobileOpen(false)}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-[#54b5ff]">
              <Shield size={23} strokeWidth={2.2} />
            </span>

            <span className="text-[17px] font-bold tracking-tight text-white">
              Blockchain{" "}
              <span className="text-[#54b5ff]">Vault</span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-7 lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-[13px] font-medium text-slate-400 transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="hidden items-center gap-2 rounded-full bg-[#2979ff] px-5 py-3 text-[13px] font-semibold text-white shadow-lg shadow-blue-500/15 transition-all hover:bg-blue-500 sm:inline-flex"
            >
              Launch App
              <ArrowUpRight size={16} />
            </Link>

            <button
              type="button"
              aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white lg:hidden"
            >
              {mobileOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        {mobileOpen && (
          <div className="border-t border-white/10 py-5 lg:hidden">
            <nav className="flex flex-col gap-1">
              {navigation.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-3 text-sm text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </Link>
              ))}

              <Link
                href="/dashboard"
                onClick={() => setMobileOpen(false)}
                className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[#2979ff] px-5 py-3 text-sm font-semibold text-white"
              >
                Launch App
                <ArrowUpRight size={16} />
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

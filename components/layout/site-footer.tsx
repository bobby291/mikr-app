
import Link from "next/link";
import { Shield, ArrowUpRight } from "lucide-react";

const footerGroups = [
  {
    title: "Product",
    links: [
      { label: "Launch App", href: "/dashboard" },
      { label: "Connect to Blockchain", href: "/connect" },
      { label: "Markets", href: "/#markets" },
      { label: "Portfolio", href: "/dashboard" },
    ],
  },
  {
    title: "Security",
    links: [
      { label: "Self-Custody", href: "/#security" },
      { label: "Hardware Wallets", href: "/#security" },
      { label: "Backup & Recovery", href: "/#security" },
      { label: "Wallet Verification", href: "/connect/verify" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Insights", href: "/#insights" },
      { label: "XRPL Guides", href: "/#xrpl" },
      { label: "Crypto News", href: "/#news" },
      { label: "XRPL Explorer", href: "https://livenet.xrpl.org" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/#company" },
      { label: "Why Blockchain Vault", href: "/#company" },
      { label: "Contact", href: "mailto:hello@blockchainvault.com" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
      { label: "Risk Disclosure", href: "/risk-disclosure" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="section-border bg-[#060d18]">
      <div className="section-container py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2.6fr]">
          {/* Brand */}
          <div className="max-w-sm">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-[#54b5ff]">
                <Shield size={23} />
              </span>

              <span className="text-lg font-bold text-white">
                Blockchain <span className="text-[#54b5ff]">Vault</span>
              </span>
            </Link>

            <p className="mt-5 text-sm leading-7 text-slate-400">
              Your Crypto. Your Keys. Your Control.
              <br />
              A smarter way to understand, monitor and manage your
              digital assets.
            </p>

            <Link
              href="/connect"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#54b5ff] transition-colors hover:text-white"
            >
              Get started <ArrowUpRight size={16} />
            </Link>
          </div>

          {/* Link groups */}
          <div className="grid grid-cols-2 gap-9 sm:grid-cols-3 lg:grid-cols-5">
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h3 className="mb-5 text-sm font-semibold text-white">
                  {group.title}
                </h3>

                <ul className="space-y-4">
                  {group.links.map((link) => {
                    const external = link.href.startsWith("https://");
                    const email = link.href.startsWith("mailto:");

                    return (
                      <li key={link.label}>
                        {external || email ? (
                          <a
                            href={link.href}
                            target={external ? "_blank" : undefined}
                            rel={external ? "noreferrer" : undefined}
                            className="text-xs leading-6 text-slate-500 transition-colors hover:text-[#54b5ff]"
                          >
                            {link.label}
                          </a>
                        ) : (
                          <Link
                            href={link.href}
                            className="text-xs leading-6 text-slate-500 transition-colors hover:text-[#54b5ff]"
                          >
                            {link.label}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 border-t border-white/[0.08] pt-7">
          <p className="max-w-4xl text-xs leading-6 text-slate-500">
            Blockchain Vault helps Every details you submitted in custody set up is 
            yours alone and is stored in the security blockchain for decentralized posession 
            which only you can acces and ensure not to share it with others.
            Digital assets are volatile and involve risk.
            Information provided on this platform is educational and
            does not constitute financial advice. Always verify
            transactions and wallet connections independently.
          </p>

          <div className="mt-7 flex flex-col justify-between gap-3 text-xs text-slate-600 sm:flex-row">
            <p>
              © 2026 Blockchain Vault. All rights reserved.
            </p>
            <p>Built around security, transparency and self-custody.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

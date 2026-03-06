import Link from "next/link";
import { Logo } from "@/components/brand/Logo";

const footerLinks = [
  {
    title: "Navigation",
    links: [
      { href: "/", label: "Home" },
      { href: "/tools", label: "Tools" },
      { href: "/blog", label: "Blog" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Tools",
    links: [
      { href: "/tools/cpi-rent-review", label: "CPI Rent Review" },
      { href: "/tools/investment-calculator", label: "Investment Calculator" },
      { href: "/tools/late-rent", label: "Late Rent Calculator" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-deep-navy border-t border-steel">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {/* Brand column */}
          <div className="space-y-4">
            <Logo size="sm" />
            <p className="text-slate-grey text-sm leading-relaxed max-w-xs">
              Free commercial property calculators and advisory tools for
              Australian landlords, tenants, and investors.
            </p>
            {/* Social links */}
            <div className="flex gap-3 pt-2">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-grey hover:text-electric-teal transition-colors"
                aria-label="LinkedIn"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Link columns */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="text-clean-white font-[family-name:var(--font-heading)] font-semibold text-sm uppercase tracking-wider mb-4">
                {group.title}
              </h3>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-slate-grey text-sm hover:text-electric-teal transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-steel flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-grey text-xs">
            &copy; {new Date().getFullYear()} Commercial Connective. All rights
            reserved.
          </p>
          <p className="text-slate-grey text-xs">
            Built for Australian commercial property professionals.
          </p>
        </div>
      </div>
    </footer>
  );
}

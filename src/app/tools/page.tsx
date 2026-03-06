import type { Metadata } from "next";
import Link from "next/link";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Tools",
  description:
    "Free commercial property calculators for CPI rent reviews, investment yields, late rent interest, and more.",
};

const tools = [
  {
    title: "CPI Rent Review",
    description:
      "Calculate rent adjustments based on CPI percentage or index values. Supports CPI + X% clauses commonly found in Australian commercial leases.",
    href: "/tools/cpi-rent-review",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-electric-teal">
        <path d="M12 20V10" /><path d="M18 20V4" /><path d="M6 20v-4" />
      </svg>
    ),
  },
  {
    title: "Investment Calculator",
    description:
      "Evaluate commercial property investments with gross and net yield calculations. Factor in acquisition costs, stamp duty, and operating expenses.",
    href: "/tools/investment-calculator",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-electric-teal">
        <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
  {
    title: "Late Rent Calculator",
    description:
      "Calculate interest on overdue rent payments. Uses daily simple interest based on the annual rate specified in your lease agreement.",
    href: "/tools/late-rent",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-electric-teal">
        <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
];

export default function ToolsPage() {
  return (
    <SectionWrapper>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold">
            Property <span className="text-electric-teal">Tools</span>
          </h1>
          <p className="mt-4 text-slate-grey max-w-xl mx-auto">
            Free calculators designed for Australian commercial property
            professionals. No sign-up required.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <Link key={tool.href} href={tool.href} className="group">
              <Card hover className="h-full">
                <div className="mb-4 p-3 bg-electric-teal/10 rounded-lg w-fit group-hover:bg-electric-teal/20 transition-colors">
                  {tool.icon}
                </div>
                <h2 className="text-lg font-bold mb-2 group-hover:text-electric-teal transition-colors">
                  {tool.title}
                </h2>
                <p className="text-slate-grey text-sm leading-relaxed">
                  {tool.description}
                </p>
                <div className="mt-4 text-electric-teal text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                  Open Calculator
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        {/* Coming soon teaser */}
        <div className="mt-12 text-center p-6 border border-dashed border-steel rounded-[--radius-card]">
          <p className="text-slate-grey text-sm">
            More tools coming soon — Fixed Rent Review, Turnover Rent, and Turnover Pro Rata calculators.
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}

import { Card } from "@/components/ui/Card";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

const features = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-electric-teal">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
        <path d="M6 10l3-3 2 2 4-4 3 3" />
      </svg>
    ),
    title: "Property Calculators",
    description:
      "CPI rent reviews, investment yields, late rent interest and more. Get instant, accurate results for your commercial property decisions.",
    href: "/tools",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-electric-teal">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
    title: "Resources & Guides",
    description:
      "Downloadable templates, outgoings trackers, and practical guides to help you manage commercial property like a pro.",
    href: "/blog",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-electric-teal">
        <circle cx="12" cy="12" r="10" />
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
    title: "Advisory Services",
    description:
      "Get expert guidance on commercial leases, rent negotiations, and property investments tailored to the Australian market.",
    href: "/contact",
  },
];

export function FeatureGrid() {
  return (
    <SectionWrapper bg="ghost-white">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-midnight">
          What We <span className="teal-underline">Offer</span>
        </h2>
        <p className="mt-4 text-slate-grey max-w-2xl mx-auto">
          Everything you need to navigate commercial property with confidence.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature) => (
          <a key={feature.title} href={feature.href} className="group">
            <Card hover className="h-full">
              <div className="mb-4 p-3 bg-electric-teal/10 rounded-lg w-fit group-hover:bg-electric-teal/20 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-electric-teal transition-colors">
                {feature.title}
              </h3>
              <p className="text-slate-grey text-sm leading-relaxed">
                {feature.description}
              </p>
              <div className="mt-4 text-electric-teal text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                Learn more
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </div>
            </Card>
          </a>
        ))}
      </div>
    </SectionWrapper>
  );
}

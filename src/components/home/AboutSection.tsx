import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Button } from "@/components/ui/Button";

export function AboutSection() {
  return (
    <SectionWrapper bg="ghost-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text content */}
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold text-midnight">
            Why{" "}
            <span className="teal-underline">Commercial Connective</span>?
          </h2>
          <div className="mt-6 space-y-4 text-slate-grey leading-relaxed">
            <p>
              Commercial property shouldn&apos;t be complicated. We built Commercial
              Connective to give landlords, tenants, and investors the practical
              tools they actually need — without the jargon, complexity, or cost.
            </p>
            <p>
              Every calculator and resource is designed specifically for the
              Australian market, so you can trust the numbers and make confident
              decisions on leases, rent reviews, and investments.
            </p>
            <p>
              Whether you&apos;re reviewing a CPI rent increase, analysing an
              investment yield, or calculating late rent interest — we&apos;ve got
              you covered.
            </p>
          </div>
          <div className="mt-8">
            <Button href="/contact" variant="secondary">
              Learn More About Us
            </Button>
          </div>
        </div>

        {/* Visual element */}
        <div className="relative">
          <div className="bg-midnight border border-steel rounded-[--radius-card] p-8">
            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-4">
                <div className="text-3xl font-bold text-electric-teal">6+</div>
                <div className="text-sm text-slate-grey mt-1">
                  Free Calculators
                </div>
              </div>
              <div className="text-center p-4">
                <div className="text-3xl font-bold text-blazing-amber">AU</div>
                <div className="text-sm text-slate-grey mt-1">
                  Market Focused
                </div>
              </div>
              <div className="text-center p-4">
                <div className="text-3xl font-bold text-electric-teal">
                  100%
                </div>
                <div className="text-sm text-slate-grey mt-1">
                  Free to Use
                </div>
              </div>
              <div className="text-center p-4">
                <div className="text-3xl font-bold text-blazing-amber">
                  0
                </div>
                <div className="text-sm text-slate-grey mt-1">
                  Sign-ups Required
                </div>
              </div>
            </div>
          </div>
          {/* Decorative glow */}
          <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-electric-teal/5 rounded-full blur-[80px]" />
        </div>
      </div>
    </SectionWrapper>
  );
}

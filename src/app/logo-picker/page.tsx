import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { LogoConceptA } from "@/components/brand/LogoConceptA";
import { LogoConceptB } from "@/components/brand/LogoConceptB";
import { LogoConceptC } from "@/components/brand/LogoConceptC";

export default function LogoPickerPage() {
  return (
    <SectionWrapper>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          Choose Your <span className="text-electric-teal">Logo</span>
        </h1>
        <p className="text-slate-grey text-center mb-12 max-w-xl mx-auto">
          Here are 3 logo concepts. Pick the one that feels right for
          Commercial Connective, and we&apos;ll refine it from there.
        </p>

        <div className="space-y-12">
          {/* Concept A */}
          <div className="bg-deep-navy border border-steel rounded-[--radius-card] p-8">
            <h2 className="text-xl font-bold mb-2">
              Concept A — &quot;The Connector&quot;
            </h2>
            <p className="text-slate-grey text-sm mb-6">
              Icon + Wordmark. Two buildings connected by an arc/growth line.
              The arc suggests connectivity and upward momentum.
            </p>
            <div className="space-y-6">
              <div className="bg-midnight p-6 rounded-lg flex items-center justify-center">
                <LogoConceptA size="lg" />
              </div>
              <div className="flex gap-8 items-center justify-center">
                <div className="bg-midnight p-4 rounded-lg">
                  <LogoConceptA size="md" />
                </div>
                <div className="bg-midnight p-4 rounded-lg">
                  <LogoConceptA size="sm" />
                </div>
                <div className="bg-midnight p-4 rounded-lg">
                  <LogoConceptA iconOnly size="md" />
                </div>
              </div>
            </div>
          </div>

          {/* Concept B */}
          <div className="bg-deep-navy border border-steel rounded-[--radius-card] p-8">
            <h2 className="text-xl font-bold mb-2">
              Concept B — &quot;CC Monogram&quot;
            </h2>
            <p className="text-slate-grey text-sm mb-6">
              Interlocking C letters — teal and amber — with a modern overlap.
              Works great as an app icon and favicon.
            </p>
            <div className="space-y-6">
              <div className="bg-midnight p-6 rounded-lg flex items-center justify-center">
                <LogoConceptB size="lg" />
              </div>
              <div className="flex gap-8 items-center justify-center">
                <div className="bg-midnight p-4 rounded-lg">
                  <LogoConceptB size="md" />
                </div>
                <div className="bg-midnight p-4 rounded-lg">
                  <LogoConceptB size="sm" />
                </div>
                <div className="bg-midnight p-4 rounded-lg">
                  <LogoConceptB iconOnly size="md" />
                </div>
              </div>
            </div>
          </div>

          {/* Concept C */}
          <div className="bg-deep-navy border border-steel rounded-[--radius-card] p-8">
            <h2 className="text-xl font-bold mb-2">
              Concept C — &quot;Bold Wordmark&quot;
            </h2>
            <p className="text-slate-grey text-sm mb-6">
              Pure typography. Thin &quot;COMMERCIAL&quot;, bold
              &quot;CONNECTIVE&quot; with an electric teal underline bar. Minimal
              and versatile.
            </p>
            <div className="space-y-6">
              <div className="bg-midnight p-6 rounded-lg flex items-center justify-center">
                <LogoConceptC size="lg" />
              </div>
              <div className="flex gap-8 items-center justify-center">
                <div className="bg-midnight p-4 rounded-lg">
                  <LogoConceptC size="md" />
                </div>
                <div className="bg-midnight p-4 rounded-lg">
                  <LogoConceptC size="sm" />
                </div>
                <div className="bg-midnight p-4 rounded-lg">
                  <LogoConceptC iconOnly size="md" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center text-slate-grey text-sm">
          <p>
            Visit <code className="text-electric-teal">/logo-picker</code> to
            see this page. Tell me which concept you prefer and I&apos;ll update
            the site!
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}

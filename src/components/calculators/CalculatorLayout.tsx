import { SectionWrapper } from "@/components/ui/SectionWrapper";

type CalculatorLayoutProps = {
  title: string;
  description: string;
  children: React.ReactNode;
};

export function CalculatorLayout({ title, description, children }: CalculatorLayoutProps) {
  return (
    <SectionWrapper>
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <a
            href="/tools"
            className="text-slate-grey hover:text-electric-teal text-sm flex items-center gap-1 mb-4 transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            Back to Tools
          </a>
          <h1 className="text-3xl sm:text-4xl font-bold">{title}</h1>
          <p className="mt-3 text-slate-grey">{description}</p>
        </div>

        <div className="bg-white border border-gray-200 rounded-[--radius-card] p-6 sm:p-8 shadow-sm">
          {children}
        </div>

        <div className="mt-6 p-4 border border-gray-200 rounded-[--radius-card] bg-white shadow-sm">
          <p className="text-slate-grey text-xs leading-relaxed">
            <strong className="text-midnight">Disclaimer:</strong> This calculator provides estimates only and should not be relied upon as financial or legal advice. Results are based on the inputs you provide and standard calculation methods. Always consult a qualified professional for specific property decisions.
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}

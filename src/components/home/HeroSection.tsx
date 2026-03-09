import { Button } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-midnight via-deep-navy to-midnight" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#00D4AA 1px, transparent 1px), linear-gradient(90deg, #00D4AA 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow effect */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-electric-teal/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-blazing-amber/5 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-electric-teal/10 border border-electric-teal/20 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 bg-electric-teal rounded-full animate-pulse" />
            <span className="text-electric-teal text-sm font-medium">
              Built for Australian Commercial Property
            </span>
          </div>

          <h1 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.1] tracking-tight text-clean-white">
            Commercial Property Tools.
            <br />
            <span className="teal-underline">Built for Results.</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-slate-grey max-w-2xl leading-relaxed">
            Calculators, resources, and insights designed for Australian
            commercial property professionals. Make smarter lease and investment
            decisions — no spreadsheets required.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Button href="/tools" size="lg">
              Explore Tools
            </Button>
            <Button href="/contact" variant="secondary" size="lg">
              Get Advisory
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="mt-12 flex items-center gap-6 text-slate-grey text-sm">
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              Free to use
            </div>
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              No sign-up needed
            </div>
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              AU focused
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

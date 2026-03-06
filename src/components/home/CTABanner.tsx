import { Button } from "@/components/ui/Button";

export function CTABanner() {
  return (
    <section className="bg-blazing-amber">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-midnight">
              Ready to Make Smarter Property Decisions?
            </h2>
            <p className="mt-2 text-midnight/70 max-w-xl">
              Get in touch for expert advice on your commercial property needs,
              or start using our free tools today.
            </p>
          </div>
          <div className="flex-shrink-0">
            <Button
              href="/contact"
              className="!bg-midnight !text-clean-white hover:!bg-deep-navy"
              size="lg"
            >
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

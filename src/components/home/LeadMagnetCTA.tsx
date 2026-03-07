"use client";

import { useState } from "react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

export function LeadMagnetCTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder — no backend yet
    setSubmitted(true);
  };

  return (
    <SectionWrapper bg="deep-navy" className="dark-section relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-r from-electric-teal/5 via-electric-teal/10 to-blazing-amber/5" />

      <div className="relative flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
        {/* Content */}
        <div className="flex-1 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-blazing-amber/10 border border-blazing-amber/20 rounded-full px-3 py-1 mb-4">
            <span className="text-blazing-amber text-xs font-semibold uppercase tracking-wider">
              Free Download
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-clean-white">
            Get Our Free{" "}
            <span className="teal-underline">Commercial Lease Toolkit</span>
          </h2>
          <p className="mt-4 text-slate-grey max-w-lg">
            Templates, checklists, and calculators to help you manage your
            commercial property portfolio. No spam, just practical tools.
          </p>
        </div>

        {/* Form */}
        <div className="flex-shrink-0 w-full lg:w-auto">
          {submitted ? (
            <div className="bg-midnight border border-emerald/30 rounded-[--radius-card] p-6 text-center">
              <div className="w-12 h-12 bg-emerald/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <p className="text-emerald font-semibold">You&apos;re in!</p>
              <p className="text-slate-grey text-sm mt-1">
                Check your inbox for the toolkit.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto"
            >
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-ghost-white text-midnight rounded-[--radius-card] px-4 py-3 text-base min-w-0 sm:min-w-[280px] focus:outline-none focus:ring-2 focus:ring-electric-teal"
              />
              <button
                type="submit"
                className="bg-blazing-amber text-midnight font-[family-name:var(--font-heading)] font-bold px-6 py-3 rounded-[--radius-card] hover:bg-molten-orange transition-colors whitespace-nowrap cursor-pointer"
              >
                Get the Toolkit
              </button>
            </form>
          )}
        </div>
      </div>
    </SectionWrapper>
  );
}

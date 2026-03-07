import type { Metadata } from "next";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Commercial Connective for advisory services, calculator help, or general inquiries.",
};

export default function ContactPage() {
  return (
    <SectionWrapper>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold">
            Get in <span className="teal-underline">Touch</span>
          </h1>
          <p className="mt-4 text-slate-grey max-w-xl mx-auto">
            Have a question about our tools, need advisory help, or just want to
            say hello? We&apos;d love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Form */}
          <div className="lg:col-span-3">
            <ContactForm />
          </div>

          {/* Contact info */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white border border-gray-200 rounded-[--radius-card] p-6 shadow-sm">
              <h3 className="font-semibold text-lg mb-4">Contact Info</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-electric-teal mt-0.5 flex-shrink-0"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  <div>
                    <p className="text-sm text-slate-grey">Email</p>
                    <a
                      href="mailto:hello@commercialconnective.com.au"
                      className="text-electric-teal hover:underline text-sm"
                    >
                      hello@commercialconnective.com.au
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-electric-teal mt-0.5 flex-shrink-0"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <div>
                    <p className="text-sm text-slate-grey">Location</p>
                    <p className="text-sm">Australia</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-[--radius-card] p-6 shadow-sm">
              <h3 className="font-semibold text-lg mb-2">Response Time</h3>
              <p className="text-slate-grey text-sm">
                We typically respond within 1-2 business days. For urgent
                matters, please indicate so in your message.
              </p>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

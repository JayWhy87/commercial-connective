import Link from "next/link";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <SectionWrapper>
      <div className="max-w-xl mx-auto text-center py-20">
        <p className="text-7xl font-bold text-electric-teal mb-4">404</p>
        <h1 className="text-3xl font-bold mb-4">Page Not Found</h1>
        <p className="text-slate-grey mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex gap-4 justify-center">
          <Button href="/">Go Home</Button>
          <Button href="/tools" variant="secondary">
            Browse Tools
          </Button>
        </div>
      </div>
    </SectionWrapper>
  );
}

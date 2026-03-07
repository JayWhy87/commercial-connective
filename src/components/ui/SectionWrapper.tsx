type SectionWrapperProps = {
  children: React.ReactNode;
  className?: string;
  id?: string;
  bg?: "midnight" | "deep-navy" | "ghost-white";
};

export function SectionWrapper({
  children,
  className = "",
  id,
  bg = "ghost-white",
}: SectionWrapperProps) {
  const bgStyles = {
    midnight: "bg-midnight text-clean-white",
    "deep-navy": "bg-deep-navy text-clean-white",
    "ghost-white": "bg-ghost-white text-midnight",
  };

  return (
    <section
      id={id}
      className={`py-12 md:py-section-sm lg:py-section ${bgStyles[bg]} ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}

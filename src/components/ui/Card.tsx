type CardProps = {
  children: React.ReactNode;
  hover?: boolean;
  className?: string;
};

export function Card({ children, hover = false, className = "" }: CardProps) {
  return (
    <div
      className={`bg-deep-navy border border-steel rounded-[--radius-card] p-6 ${
        hover
          ? "transition-all duration-300 hover:-translate-y-1 hover:border-electric-teal/50 hover:shadow-lg hover:shadow-electric-teal/10"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

type CardProps = {
  children: React.ReactNode;
  hover?: boolean;
  className?: string;
};

export function Card({ children, hover = false, className = "" }: CardProps) {
  return (
    <div
      className={`bg-white border border-gray-200 rounded-[--radius-card] p-6 shadow-sm ${
        hover
          ? "transition-all duration-300 hover:-translate-y-1 hover:border-electric-teal/50 hover:shadow-lg hover:shadow-electric-teal/20"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

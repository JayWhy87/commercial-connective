type ResultRow = {
  label: string;
  value: string;
};

type ResultDisplayProps = {
  primaryLabel: string;
  primaryValue: string;
  rows: ResultRow[];
};

export function ResultDisplay({ primaryLabel, primaryValue, rows }: ResultDisplayProps) {
  return (
    <div className="mt-8 pt-8 border-t border-steel">
      <h3 className="text-sm font-medium text-slate-grey uppercase tracking-wider mb-4">
        Results
      </h3>

      {/* Primary result */}
      <div className="bg-midnight rounded-[--radius-card] p-6 mb-6 text-center">
        <p className="text-sm text-slate-grey mb-1">{primaryLabel}</p>
        <p className="text-3xl sm:text-4xl font-bold text-electric-teal font-[family-name:var(--font-mono)]">
          {primaryValue}
        </p>
      </div>

      {/* Breakdown table */}
      <div className="space-y-3">
        {rows.map((row, i) => (
          <div
            key={i}
            className="flex items-center justify-between py-2 border-b border-steel/50 last:border-0"
          >
            <span className="text-sm text-slate-grey">{row.label}</span>
            <span className="text-sm font-medium font-[family-name:var(--font-mono)]">
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

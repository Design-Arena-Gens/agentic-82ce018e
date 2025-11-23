type FrequencyEntry = {
  number: number;
  frequency: number;
};

type FrequencyChartProps = {
  title: string;
  entries: FrequencyEntry[];
  highlight?: number[];
  maxValue?: number;
};

export function FrequencyChart({
  title,
  entries,
  highlight = [],
  maxValue
}: FrequencyChartProps) {
  const maxFrequency =
    maxValue ?? Math.max(...entries.map((entry) => entry.frequency), 1);

  return (
    <section className="space-y-3 rounded-2xl border border-slate-700/70 bg-slate-900/60 p-4">
      <header className="flex items-center justify-between">
        <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
          {title}
        </h4>
        <span className="text-xs text-slate-400">
          Max: {maxFrequency.toFixed(0)} Treffer
        </span>
      </header>
      <div className="grid grid-cols-5 gap-3 text-xs md:grid-cols-10">
        {entries.map((entry) => {
          const isHighlighted = highlight.includes(entry.number);
          const height = (entry.frequency / maxFrequency) * 100;
          return (
            <div
              key={`${title}-${entry.number}`}
              className={`flex flex-col items-center justify-end gap-1 rounded-lg border border-transparent bg-slate-950/40 p-2 ${
                isHighlighted ? "border-emerald-400/60 bg-emerald-500/10" : ""
              }`}
            >
              <div className="flex w-full flex-1 items-end">
                <span
                  className={`inline-block w-full rounded-full bg-emerald-400/80`}
                  style={{ height: `${height || 4}%` }}
                  aria-hidden
                />
              </div>
              <span className="font-semibold text-slate-200">{entry.number}</span>
              <span className="text-[10px] text-slate-400">
                {entry.frequency}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

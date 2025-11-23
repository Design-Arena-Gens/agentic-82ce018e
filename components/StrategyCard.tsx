import { EuroJackpotPick } from "@/lib/eurojackpot";
import { NumberBall } from "./NumberBall";

type StrategyCardProps = {
  pick: EuroJackpotPick;
  onGenerate: (strategy: EuroJackpotPick["strategy"]) => void;
  isActive?: boolean;
};

const labelMap: Record<EuroJackpotPick["strategy"], string> = {
  balanced: "Balance",
  hot: "Heißläufer",
  cold: "Kaltstart",
  "prime-heavy": "Primzahl Fokus"
};

export function StrategyCard({ pick, onGenerate, isActive }: StrategyCardProps) {
  return (
    <article
      className={`flex flex-col gap-4 rounded-2xl border border-slate-700/70 bg-slate-900/80 p-6 transition hover:-translate-y-1 hover:border-emerald-400/80 hover:shadow-lg hover:shadow-emerald-500/20 ${
        isActive ? "border-emerald-400/80 shadow-lg shadow-emerald-500/20" : ""
      }`}
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-emerald-300">
            {labelMap[pick.strategy]}
          </h3>
          <p className="text-sm text-slate-300/80">{pick.rationale}</p>
        </div>
        <button
          type="button"
          onClick={() => onGenerate(pick.strategy)}
          className="rounded-full border border-emerald-400/40 px-4 py-1 text-sm font-semibold text-emerald-300 transition hover:border-emerald-300 hover:bg-emerald-500/10"
        >
          Neu ziehen
        </button>
      </div>

      <div className="space-y-3">
        <div>
          <span className="text-xs uppercase tracking-wide text-slate-400">
            Hauptzahlen
          </span>
          <div className="mt-1 flex flex-wrap gap-2">
            {pick.mainNumbers.map((num) => (
              <NumberBall key={`main-${pick.strategy}-${num}`} value={num} />
            ))}
          </div>
        </div>
        <div>
          <span className="text-xs uppercase tracking-wide text-slate-400">
            Eurozahlen
          </span>
          <div className="mt-1 flex gap-2">
            {pick.euroNumbers.map((num) => (
              <NumberBall
                key={`euro-${pick.strategy}-${num}`}
                value={num}
                variant="euro"
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

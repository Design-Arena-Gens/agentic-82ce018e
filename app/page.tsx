"use client";

import { useMemo, useState } from "react";
import {
  EuroJackpotPick,
  StrategyKey,
  buildPick,
  generateAllStrategies,
  getFrequencySnapshot
} from "@/lib/eurojackpot";
import { StrategyCard } from "@/components/StrategyCard";
import { FrequencyChart } from "@/components/FrequencyChart";

const strategyOrder: StrategyKey[] = ["balanced", "hot", "cold", "prime-heavy"];

export default function HomePage() {
  const [picks, setPicks] = useState<Record<StrategyKey, EuroJackpotPick>>(() => {
    const initial = generateAllStrategies();
    return initial.reduce(
      (acc, pick) => ({
        ...acc,
        [pick.strategy]: pick
      }),
      {} as Record<StrategyKey, EuroJackpotPick>
    );
  });
  const [selectedStrategy, setSelectedStrategy] = useState<StrategyKey>("balanced");

  const { mainEntries, euroEntries, drawsEvaluated } = useMemo(
    () => getFrequencySnapshot(),
    []
  );

  const handleGenerate = (strategy: StrategyKey) => {
    const nextPick = buildPick(strategy);
    setPicks((prev) => ({
      ...prev,
      [strategy]: nextPick
    }));
    setSelectedStrategy(strategy);
  };

  const activePick = picks[selectedStrategy];

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-10 md:py-16">
      <header className="space-y-4 text-center md:text-left">
        <span className="rounded-full border border-emerald-400/60 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-300">
          Profi Tipp Zentrum
        </span>
        <h1 className="text-4xl font-bold text-white md:text-5xl">
          EuroJackpot Elite Auswahl
        </h1>
        <p className="text-lg text-slate-300 md:w-4/5">
          Vier datenbasierte Strategien, die Wahrscheinlichkeit, Zahlenstruktur und
          Tendenzen kombinieren. Wähle deinen Ansatz, aktualisiere live und
          vergleiche Frequenzen, um deinen Jackpot-Tipp zu perfektionieren.
        </p>
      </header>

      <section className="grid gap-6 md:grid-cols-2">
        {strategyOrder.map((strategy) => (
          <StrategyCard
            key={strategy}
            pick={picks[strategy]}
            onGenerate={handleGenerate}
            isActive={selectedStrategy === strategy}
          />
        ))}
      </section>

      <section className="rounded-3xl border border-slate-700/70 bg-slate-900/40 p-6 md:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold text-white">
              Aktiver Profi Tipp
            </h2>
            <p className="text-sm text-slate-300 md:max-w-md">
              Fokussiere dich auf die Strategie, der du am meisten vertraust. Der
              aktuelle Tipp lässt sich direkt übernehmen oder als Inspiration für
              Systemscheine nutzen.
            </p>
            <div className="flex flex-wrap gap-3">
              {activePick.mainNumbers.map((num) => (
                <span
                  key={`summary-main-${num}`}
                  className="rounded-full border border-emerald-500/60 px-4 py-1 text-lg font-semibold text-emerald-300"
                >
                  {num}
                </span>
              ))}
              <span className="mx-1 inline-flex h-full items-center text-slate-500">
                +
              </span>
              {activePick.euroNumbers.map((num) => (
                <span
                  key={`summary-euro-${num}`}
                  className="rounded-full border border-sky-400/60 px-4 py-1 text-lg font-semibold text-sky-300"
                >
                  {num}
                </span>
              ))}
            </div>
          </div>
          <div className="space-y-2 rounded-2xl border border-slate-700/70 bg-slate-950/60 p-4 text-sm text-slate-300 md:max-w-xs">
            <p>
              <span className="font-semibold text-emerald-300">
                Strategie:&nbsp;
              </span>
              <span className="capitalize">
                {selectedStrategy.replace("-", " ")}
              </span>
            </p>
            <p>
              <span className="font-semibold text-emerald-300">
                Begründung:&nbsp;
              </span>
              {activePick.rationale}
            </p>
            <button
              type="button"
              onClick={() => handleGenerate(selectedStrategy)}
              className="mt-3 w-full rounded-full bg-emerald-400/90 py-2 text-center font-semibold text-slate-950 transition hover:bg-emerald-300"
            >
              Tipp neu berechnen
            </button>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <header className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-white">
              Frequenz-Analyse der Referenzziehungen
            </h2>
            <p className="text-sm text-slate-400">
              {drawsEvaluated} gezogene Stichproben, automatische Hervorhebung
              deiner aktiven Zahlen.
            </p>
          </div>
          <div className="rounded-full border border-slate-700/70 px-4 py-1 text-xs uppercase tracking-widest text-slate-400">
            Analyse Snapshot 2024
          </div>
        </header>

        <div className="grid gap-4">
          <FrequencyChart
            title="Hauptzahlen"
            entries={mainEntries}
            highlight={activePick.mainNumbers}
          />
          <FrequencyChart
            title="Eurozahlen"
            entries={euroEntries}
            highlight={activePick.euroNumbers}
          />
        </div>
      </section>

      <footer className="border-t border-slate-800 pt-6 text-xs text-slate-500">
        Spielteilnahme ab 18. Keine Gewinngarantie. Glücksspiel kann süchtig
        machen – bitte verantwortungsvoll spielen.
      </footer>
    </main>
  );
}

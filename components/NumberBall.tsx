type NumberBallProps = {
  value: number;
  variant?: "main" | "euro";
};

const colorMap = {
  main: "bg-amber-500 text-slate-950",
  euro: "bg-sky-400 text-slate-950"
};

export function NumberBall({ value, variant = "main" }: NumberBallProps) {
  return (
    <span
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full font-semibold shadow-lg shadow-slate-900/50 ${colorMap[variant]}`}
    >
      {value}
    </span>
  );
}

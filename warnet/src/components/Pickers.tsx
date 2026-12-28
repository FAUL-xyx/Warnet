import { categories, rupiah } from "@/data/demo";

const tier: Record<string, { color: string; fans: number }> = {
  regular: { color: "#5fc4d6", fans: 1 }, vip: { color: "#f08a3c", fans: 2 }, premium: { color: "#f2c45a", fans: 3 },
};

export function PcArt({ id, className }: { id: string; className?: string }) {
  const { color, fans } = tier[id];
  return (
    <svg viewBox="0 0 100 120" className={className} aria-hidden fill="none">
      <rect x="14" y="6" width="72" height="104" rx="10" fill="#0d1014" stroke={color} strokeWidth="2.5" />
      <path d="M24 110v8M76 110v8M22 16h30" stroke={color} strokeWidth="3" strokeLinecap="round" />
      {Array.from({ length: fans }, (_, i) => (
        <g key={i} transform={`translate(50 ${66 + (i - (fans - 1) / 2) * 29})`}>
          <circle r="13" stroke={color} strokeWidth="2" fill={color} fillOpacity=".15" />
          <g className="spin">
            {[0, 72, 144, 216, 288].map((a) => <path key={a} d="M0 0C3-4 9-7 5-11C0-12-3-6 0 0Z" fill={color} transform={`rotate(${a})`} />)}
          </g>
          <circle r="2.5" fill="#f1eee8" />
        </g>
      ))}
    </svg>
  );
}

const box = "cursor-pointer border border-white/20 bg-white/5 text-center transition has-checked:border-accent has-checked:bg-accent/25 has-focus-visible:outline-2";

export function CatPicker({ value, prices, onChange }: { value: string; prices: Record<string, number>; onChange: (id: string) => void }) {
  return (
    <fieldset className="col-span-full min-w-0">
      <legend className="mb-2">Kategori PC</legend>
      <div className="grid grid-cols-3 gap-2">
        {categories.map((c) => (
          <label key={c.id} className={`${box} rounded-2xl px-1 py-3`}>
            <input type="radio" name="cat" className="sr-only" checked={value === c.id} onChange={() => onChange(c.id)} />
            <PcArt id={c.id} className="mx-auto h-16" />
            <span className="mt-1 block font-display text-xl">{c.name}</span>
            <span className="block text-sm text-muted">{rupiah(prices[c.id])}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function HourPicker({ value, onChange }: { value: number; onChange: (h: number) => void }) {
  return (
    <fieldset className="col-span-full min-w-0">
      <legend className="mb-2">Durasi (jam)</legend>
      <div className="grid grid-cols-5 gap-2">
        {[1, 2, 3, 4, 5].map((h) => (
          <label key={h} className={`${box} rounded-full py-2 text-lg`}>
            <input type="radio" name="hours" className="sr-only" checked={value === h} onChange={() => onChange(h)} />
            {h}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

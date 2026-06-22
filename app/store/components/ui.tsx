import type { ReactNode } from "react";

export function Field({
  label,
  onChange,
  readOnly,
  value,
}: {
  label: string;
  onChange?: (value: string) => void;
  readOnly?: boolean;
  value: string;
}) {
  return (
    <label className="block text-sm font-black">
      {label}
      <input
        className="mt-2 h-11 w-full rounded-md border border-stone-300 bg-white px-3 font-semibold outline-none focus:border-teal-700 read-only:bg-stone-100 read-only:text-stone-500"
        readOnly={readOnly}
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
      />
    </label>
  );
}

export function Panel({
  children,
  eyebrow,
  title,
}: {
  children: ReactNode;
  eyebrow: string;
  title: string;
}) {
  return (
    <section className="rounded-lg border border-orange-200 bg-white p-4 shadow-sm md:p-6">
      <div className="mb-5">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-stone-500">{eyebrow}</p>
        <h1 className="mt-1 text-3xl font-black tracking-tight">{title}</h1>
      </div>
      {children}
    </section>
  );
}

export function EmptyState({ text, title }: { text: string; title: string }) {
  return (
    <div className="grid min-h-[260px] place-items-center rounded-lg border border-dashed border-stone-300 bg-[#fbfaf7] p-8 text-center">
      <div>
        <h3 className="text-2xl font-black">{title}</h3>
        <p className="mt-2 max-w-sm text-sm leading-6 text-stone-600">{text}</p>
      </div>
    </div>
  );
}

export function SummaryLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span>{label}</span>
      <span className="font-black text-stone-950">{value}</span>
    </div>
  );
}

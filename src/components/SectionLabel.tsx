// Tiny mono label, anchored top-right of a section.
export default function SectionLabel({ children }: { children: string }) {
  return (
    <p className="eyebrow mb-6 text-right text-[11px] tracking-[0.14em]">
      {children}
    </p>
  );
}

import { security, sectionLabels } from "@/content.config";
import SectionLabel from "./SectionLabel";

export default function Security() {
  return (
    <div className="mx-auto max-w-layout px-4 py-24">
      <SectionLabel>{sectionLabels.security}</SectionLabel>
      <div className="rounded-2xl bg-teal p-10 text-white">
        <div className="grid gap-8 md:grid-cols-3">
          {security.blocks.map((b) => (
            <div key={b.label}>
              <h3 className="text-lg font-medium text-white">{b.label}</h3>
              <p className="mt-3 text-sm text-white/70">{b.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

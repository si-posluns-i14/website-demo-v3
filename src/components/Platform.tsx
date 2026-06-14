import { platform, sectionLabels } from "@/content.config";
import SectionLabel from "./SectionLabel";

export default function Platform() {
  return (
    <div className="mx-auto max-w-layout px-4 py-24">
      <SectionLabel>{sectionLabels.platform}</SectionLabel>
      <div className="grid gap-6 md:grid-cols-3">
        {platform.steps.map((s, i) => (
          <div
            key={s.title}
            className="rounded-xl border border-line bg-white p-6 transition-colors hover:border-steel"
          >
            <span className="font-mono text-sm text-accent">0{i + 1}</span>
            <h3 className="mt-3 text-xl font-medium">{s.title}</h3>
            <p className="mt-3 text-sm text-ink/60">{s.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

import { featureDeepDive, sectionLabels } from "@/content.config";
import SectionLabel from "./SectionLabel";

export default function FeatureDeepDive() {
  const [lead, ...rest] = featureDeepDive.paragraphs;
  return (
    <div className="mx-auto max-w-3xl px-4 py-24">
      <SectionLabel>{sectionLabels.howWeWork}</SectionLabel>
      <p className="text-xl font-medium leading-snug tracking-tight md:text-2xl">
        {lead}
      </p>
      <div className="mt-8 space-y-5 text-ink/70">
        {rest.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </div>
  );
}

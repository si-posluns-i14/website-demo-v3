import { sectionLabels } from "@/content.config";
import SectionLabel from "./SectionLabel";

// "News & Research" — blank in the map. Anchor target only; body left empty
// so future content can drop in without restructuring.
export default function Research() {
  return (
    <div className="mx-auto max-w-layout px-4 py-24">
      <SectionLabel>{sectionLabels.research}</SectionLabel>
    </div>
  );
}

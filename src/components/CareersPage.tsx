import { sectionLabels } from "@/content.config";
import SectionLabel from "./SectionLabel";
import Careers from "./Careers";

export default function CareersPage() {
  return (
    <div className="mx-auto max-w-layout px-4 pt-24">
      <SectionLabel>{sectionLabels.careers}</SectionLabel>
      <Careers />
    </div>
  );
}

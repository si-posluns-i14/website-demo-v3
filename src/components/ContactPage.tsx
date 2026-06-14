import { sectionLabels } from "@/content.config";
import SectionLabel from "./SectionLabel";
import Contact from "./Contact";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-layout px-4 pt-24">
      <SectionLabel>{sectionLabels.contact}</SectionLabel>
      <Contact />
    </div>
  );
}

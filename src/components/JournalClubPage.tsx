import { sectionLabels } from "@/content.config";
import SectionLabel from "./SectionLabel";
import JournalClub from "./JournalClub";

export default function JournalClubPage() {
  return (
    <div className="mx-auto max-w-layout px-4 pt-24">
      <SectionLabel>{sectionLabels.journalClub}</SectionLabel>
      <JournalClub />
    </div>
  );
}

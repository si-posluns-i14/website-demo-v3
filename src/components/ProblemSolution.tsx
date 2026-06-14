import { problemSolution, sectionLabels } from "@/content.config";
import SectionLabel from "./SectionLabel";

export default function ProblemSolution() {
  return (
    <div className="mx-auto max-w-layout px-4 py-24">
      <SectionLabel>{sectionLabels.problemSolution}</SectionLabel>
      <div className="space-y-8 text-center">
        <h2 className="mx-auto max-w-3xl text-2xl font-semibold tracking-tight md:text-3xl">
          {problemSolution.problem}
        </h2>
        <div className="text-ink/30">↓</div>
        <h2 className="mx-auto max-w-3xl text-2xl font-semibold tracking-tight md:text-3xl">
          {problemSolution.solution}
        </h2>
      </div>
    </div>
  );
}

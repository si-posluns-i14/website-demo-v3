import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProblemSolution from "@/components/ProblemSolution";
import Platform from "@/components/Platform";
import FeatureDeepDive from "@/components/FeatureDeepDive";
import Security from "@/components/Security";
import Team from "@/components/Team";
import ClosingCTA from "@/components/ClosingCTA";
import Careers from "@/components/Careers";
import JournalClub from "@/components/JournalClub";
import Footer from "@/components/Footer";

// Section order mirrors i14-site-map.tex.
// Blank map sections (Social proof, News & Research) are intentionally not mounted.

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        {/* 1. Hero */}
        <Hero />

        {/* 2. Social proof — blank in the map */}

        {/* 3. Problem -> Solution */}
        <section id="section-2">
          <ProblemSolution />
        </section>

        {/* 4. The Platform */}
        <section id="section-3">
          <Platform />
        </section>

        {/* 5. Feature deep-dive + How We Work */}
        <section id="section-4">
          <FeatureDeepDive />
        </section>

        {/* 6. Security & governance */}
        <Security />

        {/* 7. Team */}
        <section id="team">
          <Team />
        </section>

        {/* 8. News & Research — blank in the map */}

        {/* 9. Closing CTA */}
        <ClosingCTA />

        {/* Separate pages */}
        <section id="careers">
          <Careers />
        </section>
        <section id="journal-club">
          <JournalClub />
        </section>
      </main>
      {/* 10. Footer */}
      <Footer />
    </>
  );
}

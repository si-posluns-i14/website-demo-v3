import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProblemSolution from "@/components/ProblemSolution";
import Platform from "@/components/Platform";
import FeatureDeepDive from "@/components/FeatureDeepDive";
import Security from "@/components/Security";
import Team from "@/components/Team";
import Research from "@/components/Research";
import ClosingCTA from "@/components/ClosingCTA";
import CareersPage from "@/components/CareersPage";
import JournalClubPage from "@/components/JournalClubPage";
import ContactPage from "@/components/ContactPage";
import Footer from "@/components/Footer";

// Tiny hash-based router.
//   - "#/careers"       -> Careers subpage
//   - "#/journal-club"  -> Journal Club subpage
//   - "#/contact"       -> Contact subpage
//   - anything else (incl. "#platform", "#how-we-work", "")  -> main page
function useHashRoute() {
  const get = () =>
    typeof window === "undefined" ? "" : window.location.hash;
  const [hash, setHash] = useState(get);
  useEffect(() => {
    const onChange = () => setHash(get());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return hash;
}

function MainPage() {
  return (
    <>
      <Hero />
      <ProblemSolution />
      <section id="platform">
        <Platform />
      </section>
      <section id="how-we-work">
        <FeatureDeepDive />
      </section>
      <Security />
      <section id="team">
        <Team />
      </section>
      <section id="research">
        <Research />
      </section>
      <ClosingCTA />
    </>
  );
}

export default function App() {
  const hash = useHashRoute();
  const isCareers = hash.startsWith("#/careers");
  const isJournalClub = hash.startsWith("#/journal-club");
  const isContact = hash.startsWith("#/contact");

  // Scroll to top on subpage entry / Home click. (In-page anchor clicks
  // like #platform are handled natively by the browser.)
  useEffect(() => {
    if (
      isCareers ||
      isJournalClub ||
      isContact ||
      hash === "" ||
      hash === "#"
    ) {
      window.scrollTo(0, 0);
    }
  }, [hash, isCareers, isJournalClub, isContact]);

  return (
    <>
      <Navbar />
      <main>
        {isCareers ? (
          <CareersPage />
        ) : isJournalClub ? (
          <JournalClubPage />
        ) : isContact ? (
          <ContactPage />
        ) : (
          <MainPage />
        )}
      </main>
      <Footer />
    </>
  );
}

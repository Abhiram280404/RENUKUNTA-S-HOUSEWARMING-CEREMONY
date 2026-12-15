import React, { useCallback, useEffect, useState } from "react";
import { ClosingSection } from "./components/ClosingSection";
import { CeremonySection } from "./components/CeremonySection";
import { DateSection } from "./components/DateSection";
import { HeroSection } from "./components/HeroSection";
import { LocationSection } from "./components/LocationSection";
import { LunchSection } from "./components/LunchSection";
import { MusicToggle } from "./components/MusicToggle";
import { PetalCanvas } from "./components/PetalCanvas";
import { WelcomeSection } from "./components/WelcomeSection";
import { indianAudio } from "./utils/indianAudio";

export default function App() {
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [userMuted, setUserMuted] = useState(false);

  const handleToggleMusic = useCallback(async () => {
    if (musicPlaying) {
      indianAudio.stop();
      setMusicPlaying(false);
      setUserMuted(true);
    } else {
      const started = await indianAudio.start();
      if (started) {
        setMusicPlaying(true);
        setUserMuted(false);
      }
    }
  }, [musicPlaying]);

  // "ENTER OUR HOME" is an explicit visitor interaction:
  // smoothly enter the welcome section and begin auspicious instrumental music
  // unless the visitor explicitly muted it beforehand.
  const handleEnterHome = useCallback(async () => {
    const target = document.getElementById("welcome");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    if (!musicPlaying && !userMuted) {
      const started = await indianAudio.start();
      if (started) {
        setMusicPlaying(true);
      }
    }
  }, [musicPlaying, userMuted]);

  useEffect(() => {
    return () => {
      indianAudio.stop();
    };
  }, []);

  return (
    <div className="invitation-app">
      <PetalCanvas />
      <MusicToggle isPlaying={musicPlaying} onToggle={handleToggleMusic} />

      <HeroSection onEnterHome={handleEnterHome} />

      <main>
        <WelcomeSection />
        <CeremonySection />
        <DateSection />
        <LocationSection />
        <LunchSection />
      </main>

      <ClosingSection />
    </div>
  );
}

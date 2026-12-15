import React, { useCallback, useEffect, useRef, useState } from "react";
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
  const userMutedRef = useRef(false);

  const handleToggleMusic = useCallback(async () => {
    if (musicPlaying) {
      userMutedRef.current = true;
      indianAudio.stop();
      setMusicPlaying(false);
    } else {
      userMutedRef.current = false;
      const started = await indianAudio.start();
      if (started) {
        setMusicPlaying(true);
      }
    }
  }, [musicPlaying]);

  const handleEnterHome = useCallback(async () => {
    const target = document.getElementById("welcome");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    if (!musicPlaying && !userMutedRef.current) {
      const started = await indianAudio.start();
      if (started) {
        setMusicPlaying(true);
      }
    }
  }, [musicPlaying]);

  useEffect(() => {
    let cancelled = false;
    const interactionEvents = ["pointerdown", "touchstart", "click", "keydown"];

    const detachListeners = () => {
      interactionEvents.forEach((evt) => {
        window.removeEventListener(evt, unlockOnFirstGesture, true);
      });
    };

    const tryAutoStart = async () => {
      if (cancelled || userMutedRef.current) return false;
      const started = await indianAudio.start();
      if (started && !cancelled && !userMutedRef.current) {
        setMusicPlaying(true);
        detachListeners();
        return true;
      }
      return false;
    };

    function unlockOnFirstGesture(event) {
      if (event.target?.closest?.(".music-toggle")) {
        return;
      }
      void tryAutoStart();
    }

    // Attempt immediate playback when the invitation opens
    tryAutoStart().then((started) => {
      if (!started && !cancelled && !userMutedRef.current) {
        // Fallback for browsers that block audio until the first user gesture
        interactionEvents.forEach((evt) => {
          window.addEventListener(evt, unlockOnFirstGesture, {
            capture: true,
            passive: true,
          });
        });
      }
    });

    return () => {
      cancelled = true;
      detachListeners();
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

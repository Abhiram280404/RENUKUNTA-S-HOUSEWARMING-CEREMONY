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
  const [userMuted, setUserMuted] = useState(false);
  const userMutedRef = useRef(false);

  const handleToggleMusic = useCallback(() => {
    if (musicPlaying) {
      userMutedRef.current = true;
      setUserMuted(true);
      indianAudio.stop();
    } else {
      userMutedRef.current = false;
      setUserMuted(false);
      void indianAudio.start();
    }
  }, [musicPlaying]);

  const handleEnterHome = useCallback(() => {
    const target = document.getElementById("welcome");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    if (!userMutedRef.current) {
      void indianAudio.start();
    }
  }, []);

  useEffect(() => {
    const unsubscribe = indianAudio.subscribe(setMusicPlaying);
    let cancelled = false;

    const activationEvents = [
      "click",
      "touchend",
      "pointerup",
      "mousedown",
      "keydown",
      "touchstart",
    ];

    const detachListeners = () => {
      activationEvents.forEach((evt) => {
        window.removeEventListener(evt, unlockOnFirstGesture, true);
      });
    };

    function unlockOnFirstGesture(event) {
      if (cancelled || userMutedRef.current) return;
      if (event.target?.closest?.(".music-toggle")) return;

      // Call start() synchronously inside the event handler for iOS/Chrome activation
      indianAudio.start().then((started) => {
        if (started) {
          detachListeners();
        }
      });
    }

    // Attach first-gesture unlock listeners immediately so any tap/click/key
    // unlocks audio even if the browser keeps initial resume() pending.
    activationEvents.forEach((evt) => {
      window.addEventListener(evt, unlockOnFirstGesture, {
        capture: true,
        passive: true,
      });
    });

    // Attempt immediate playback when the invitation opens
    indianAudio.start().then((started) => {
      if (started && !cancelled) {
        detachListeners();
      }
    });

    return () => {
      cancelled = true;
      detachListeners();
      unsubscribe();
      indianAudio.stop();
    };
  }, []);

  return (
    <div className="invitation-app">
      <PetalCanvas />
      <MusicToggle
        isPlaying={musicPlaying}
        userMuted={userMuted}
        onToggle={handleToggleMusic}
      />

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

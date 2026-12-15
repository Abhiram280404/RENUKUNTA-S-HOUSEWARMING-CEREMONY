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
import { INVITATION_CONFIG } from "./config/invitationConfig";

function getSessionPreference(key) {
  try {
    return window.sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

function setSessionPreference(key, value) {
  try {
    window.sessionStorage.setItem(key, value);
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

export default function App() {
  const { audioSrc, storageKey } = INVITATION_CONFIG.music;
  const audioRef = useRef(null);
  const [musicPlaying, setMusicPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    const handlePlaying = () => setMusicPlaying(true);
    const handleStopped = () => setMusicPlaying(false);

    audio.addEventListener("playing", handlePlaying);
    audio.addEventListener("pause", handleStopped);
    audio.addEventListener("ended", handleStopped);
    audio.addEventListener("error", handleStopped);

    // Respect current-session OFF preference; otherwise attempt autoplay on load.
    // Desktop browsers commonly block unmuted autoplay until the visitor interacts.
    const pref = getSessionPreference(storageKey);
    const tryPlay = () => {
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => setMusicPlaying(false));
      }
    };

    if (pref !== "off") {
      tryPlay();
    }

    // If autoplay was blocked, start on the first interaction anywhere on the page.
    // Do not intercept the floating music button: its own click handler toggles playback.
    const handleFirstInteraction = (event) => {
      if (event.target.closest?.(".music-toggle")) return;
      document.removeEventListener("pointerdown", handleFirstInteraction, true);
      if (getSessionPreference(storageKey) !== "off" && audio.paused) {
        tryPlay();
      }
    };
    document.addEventListener("pointerdown", handleFirstInteraction, true);

    return () => {
      document.removeEventListener("pointerdown", handleFirstInteraction, true);
      audio.removeEventListener("playing", handlePlaying);
      audio.removeEventListener("pause", handleStopped);
      audio.removeEventListener("ended", handleStopped);
      audio.removeEventListener("error", handleStopped);
      audio.pause();
    };
  }, [audioSrc, storageKey]);

  const handleToggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      setSessionPreference(storageKey, "off");
      setMusicPlaying(false);
    } else {
      setSessionPreference(storageKey, "on");
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          setMusicPlaying(false);
        });
      }
    }
  }, [storageKey]);

  const handleEnterHome = useCallback(() => {
    const target = document.getElementById("welcome");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <div className="invitation-app">
      <audio ref={audioRef} src={audioSrc} loop preload="auto" playsInline />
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

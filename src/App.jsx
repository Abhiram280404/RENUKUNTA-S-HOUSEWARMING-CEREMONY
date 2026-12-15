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
    const audio = new Audio(audioSrc);
    audio.loop = true;
    audio.preload = "auto";
    audioRef.current = audio;

    const handlePlay = () => setMusicPlaying(true);
    const handlePause = () => setMusicPlaying(false);

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    // Respect current-session OFF preference; otherwise attempt autoplay on load
    const pref = getSessionPreference(storageKey);
    if (pref !== "off") {
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          // Browser blocked unmuted autoplay; toggle stays ready for visitor
          setMusicPlaying(false);
        });
      }
    }

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.pause();
      audioRef.current = null;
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

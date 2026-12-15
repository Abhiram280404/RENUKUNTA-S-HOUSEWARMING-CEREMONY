import React from "react";
import { INVITATION_CONFIG } from "../config/invitationConfig";

export function MusicToggle({ isPlaying, userMuted, onToggle }) {
  const label = isPlaying
    ? INVITATION_CONFIG.music.labelOn
    : userMuted
      ? INVITATION_CONFIG.music.labelOff
      : INVITATION_CONFIG.music.labelTap;

  return (
    <button
      type="button"
      onClick={onToggle}
      className={`music-toggle ${isPlaying ? "is-playing" : ""}`}
      aria-pressed={isPlaying}
      aria-label={
        isPlaying
          ? "Turn off traditional instrumental background music"
          : "Turn on traditional instrumental background music"
      }
      title={INVITATION_CONFIG.music.ragaTitle}
    >
      <span className="music-bars" aria-hidden="true">
        <span className="music-bar" />
        <span className="music-bar" />
        <span className="music-bar" />
      </span>
      <span className="music-label">{label}</span>
    </button>
  );
}

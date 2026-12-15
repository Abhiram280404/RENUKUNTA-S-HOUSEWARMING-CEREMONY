import React from "react";
import { INVITATION_CONFIG } from "../config/invitationConfig";

export function MusicToggle({ isPlaying, onToggle }) {
  const { iconOn, iconOff, titleOn, titleOff } = INVITATION_CONFIG.music;

  return (
    <button
      type="button"
      onClick={onToggle}
      className={`music-toggle ${isPlaying ? "is-playing" : ""}`}
      aria-pressed={isPlaying}
      aria-label={isPlaying ? titleOn : titleOff}
      title={isPlaying ? titleOn : titleOff}
    >
      <span className="music-icon" aria-hidden="true">
        {isPlaying ? iconOn : iconOff}
      </span>
    </button>
  );
}

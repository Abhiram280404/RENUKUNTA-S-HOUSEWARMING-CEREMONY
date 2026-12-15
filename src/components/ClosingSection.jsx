import React from "react";
import { INVITATION_CONFIG } from "../config/invitationConfig";
import { useReveal } from "../hooks/useReveal";
import {
  BrassDiya,
  OmEmblem,
  RangoliDivider,
  SwastikEmblem,
} from "./TraditionalMotifs";

export function ClosingSection() {
  const [ref, visible] = useReveal(0.12);
  const { closing, hosts, hero, concept } = INVITATION_CONFIG;

  return (
    <footer
      id="closing"
      ref={ref}
      className={`section-forest closing-section reveal-section ${
        visible ? "is-visible" : ""
      }`}
    >
      <div className="container-wide closing-grid">
        {/* Actual building photograph in an atmospheric architectural frame */}
        <div className="closing-photo-wrap">
          <div className="closing-photo-frame">
            <img
              src={hero.buildingImage}
              alt={hero.buildingAlt}
              className="closing-building-img"
              loading="lazy"
            />
          </div>
        </div>

        {/* Closing Blessings & Warm Welcome */}
        <div className="closing-message-wrap">
          <div className="closing-sacred-trio" aria-hidden="true">
            <SwastikEmblem size={32} dark />
            <BrassDiya size={62} className="closing-diya" />
            <OmEmblem size={32} dark />
          </div>

          <p className="closing-english">&ldquo;{closing.englishMessage}&rdquo;</p>

          <RangoliDivider dark />

          <div className="closing-telugu" lang="te">
            {closing.teluguLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          <div className="closing-signoff">
            <p className="signoff-prefix">{closing.signOffPrefix}</p>
            <p className="signoff-names">{hosts.names}</p>
          </div>

          <p className="closing-welcome-banner">{closing.welcomeStatement}</p>
        </div>
      </div>

      {/* Subtle architectural fade-out footer */}
      <div className="closing-fade-footer">
        <p className="footer-concept">{concept.tagline}</p>
        <a href="#top" className="back-to-top">
          Back to Entrance ↑
        </a>
      </div>
    </footer>
  );
}

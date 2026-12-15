import React from "react";
import { INVITATION_CONFIG } from "../config/invitationConfig";
import { useReveal } from "../hooks/useReveal";
import { OmEmblem, RangoliDivider, SwastikEmblem } from "./TraditionalMotifs";

export function WelcomeSection() {
  const [ref, visible] = useReveal(0.15);
  const { welcome, hosts, concept } = INVITATION_CONFIG;

  return (
    <section
      id="welcome"
      ref={ref}
      className={`section-ivory welcome-section reveal-section ${
        visible ? "is-visible" : ""
      }`}
    >
      <div className="container-narrow">
        <div className="architectural-card welcome-card">
          <span className="corner-ornament corner-tl" aria-hidden="true" />
          <span className="corner-ornament corner-tr" aria-hidden="true" />
          <span className="corner-ornament corner-bl" aria-hidden="true" />
          <span className="corner-ornament corner-br" aria-hidden="true" />

          <div className="welcome-emblems" aria-hidden="true">
            <SwastikEmblem size={30} />
            <span className="emblem-sep" />
            <OmEmblem size={30} />
          </div>

          <p className="section-eyebrow">{welcome.sectionLabel}</p>
          <p className="concept-epigraph">&ldquo;{concept.tagline}&rdquo;</p>

          <RangoliDivider className="my-divider" />

          <p className="welcome-english">{welcome.englishWording}</p>

          <p className="welcome-telugu" lang="te">
            {welcome.teluguWording}
          </p>

          <div className="welcome-hosts-plaque">
            <span className="plaque-caption">{hosts.label}</span>
            <h2 className="plaque-names">{hosts.names}</h2>
          </div>
        </div>
      </div>
    </section>
  );
}

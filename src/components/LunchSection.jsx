import React from "react";
import { INVITATION_CONFIG } from "../config/invitationConfig";
import { useReveal } from "../hooks/useReveal";
import { HospitalityLeafMotif } from "./TraditionalMotifs";

export function LunchSection() {
  const [ref, visible] = useReveal(0.2);
  const { lunch } = INVITATION_CONFIG;

  return (
    <section
      id="lunch"
      ref={ref}
      className={`section-ivory lunch-section reveal-section ${
        visible ? "is-visible" : ""
      }`}
    >
      <div className="container-narrow">
        <div className="lunch-banner">
          <div className="lunch-motif">
            <HospitalityLeafMotif />
          </div>
          <p className="section-eyebrow">{lunch.sectionLabel}</p>
          <h2 className="lunch-title">{lunch.announcement}</h2>
          <div className="lunch-gold-rule" aria-hidden="true" />
          <p className="lunch-subtitle">{lunch.subtitle}</p>
        </div>
      </div>
    </section>
  );
}

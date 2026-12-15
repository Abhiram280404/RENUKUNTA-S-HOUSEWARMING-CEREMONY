import React from "react";
import { INVITATION_CONFIG } from "../config/invitationConfig";
import { useReveal } from "../hooks/useReveal";
import { CeremonyIllustration, RangoliDivider } from "./TraditionalMotifs";

export function CeremonySection() {
  const [ref, visible] = useReveal(0.12);
  const { ceremonies } = INVITATION_CONFIG;

  return (
    <section
      id="ceremonies"
      ref={ref}
      className={`section-sandstone ceremony-section reveal-section ${
        visible ? "is-visible" : ""
      }`}
    >
      <div className="container-wide">
        <div className="section-header">
          <p className="section-eyebrow">{ceremonies.sectionLabel}</p>
          <h2 className="section-heading">{ceremonies.sectionTitle}</h2>
          <RangoliDivider />
        </div>

        <div className="ceremony-timeline">
          <div className="timeline-spine" aria-hidden="true" />
          {ceremonies.items.map((item, idx) => (
            <article
              key={item.number}
              className="ceremony-card"
              style={{ transitionDelay: `${idx * 140}ms` }}
            >
              <div className="ceremony-node" aria-hidden="true">
                <span>{item.number}</span>
              </div>

              <div className="ceremony-illustration">
                <CeremonyIllustration type={item.icon} />
              </div>

              <div className="ceremony-body">
                <p className="ceremony-index">
                  {item.number} &mdash; {item.title}
                </p>
                <p className="ceremony-desc">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

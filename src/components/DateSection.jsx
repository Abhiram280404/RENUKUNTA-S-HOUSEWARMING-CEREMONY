import React from "react";
import { INVITATION_CONFIG } from "../config/invitationConfig";
import { useReveal } from "../hooks/useReveal";
import { RangoliDivider } from "./TraditionalMotifs";

export function DateSection() {
  const [ref, visible] = useReveal(0.18);
  const { date } = INVITATION_CONFIG;

  return (
    <section
      id="date"
      ref={ref}
      className={`section-forest date-section reveal-section ${
        visible ? "is-visible" : ""
      }`}
    >
      <div className="container-narrow">
        <div className="calendar-monument">
          <p className="section-eyebrow eyebrow-gold">{date.sectionLabel}</p>

          <RangoliDivider dark />

          <div className="calendar-plaque" aria-label={date.fullDate}>
            <span className="calendar-weekday">{date.dayOfWeek}</span>
            <div className="calendar-center-row">
              <span className="calendar-hairline" aria-hidden="true" />
              <span className="calendar-day">{date.dayNumber}</span>
              <span className="calendar-hairline" aria-hidden="true" />
            </div>
            <div className="calendar-month-year">
              <span className="calendar-month">{date.month}</span>
              <span className="calendar-dot" aria-hidden="true">
                •
              </span>
              <span className="calendar-year">{date.year}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

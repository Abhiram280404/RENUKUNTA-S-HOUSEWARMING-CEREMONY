import React from "react";
import { INVITATION_CONFIG } from "../config/invitationConfig";
import {
  BrassDiya,
  MangoLeafToranam,
  OmEmblem,
  SwastikEmblem,
} from "./TraditionalMotifs";

export function HeroSection({ onEnterHome }) {
  const { sacredInvocation, title, concept, hosts, hero } = INVITATION_CONFIG;

  return (
    <header className="hero-section" id="top">
      {/* Subtle morning sunlight rays */}
      <div className="hero-sunlight" aria-hidden="true" />
      <div className="hero-grain" aria-hidden="true" />

      {/* Traditional mango leaf toranam along the threshold */}
      <MangoLeafToranam className="hero-toranam" />

      <div className="hero-container">
        {/* Editorial Architectural Typography Column */}
        <div className="hero-content">
          <div className="hero-sacred-row animate-hero-1">
            <SwastikEmblem size={36} dark />
            <div className="hero-sacred" lang="te">
              <p className="sacred-line">{sacredInvocation.ganesha}</p>
              <p className="sacred-subline">{sacredInvocation.auspicious}</p>
            </div>
            <OmEmblem size={36} dark />
          </div>

          <div className="hero-rule animate-hero-2" aria-hidden="true">
            <span className="rule-diamond" />
          </div>

          <div className="hero-title-block animate-hero-2">
            <span className="hero-prefix">{title.prefix}</span>
            <h1 className="hero-title">
              <span className="hero-family">{title.family}</span>
              <span className="hero-event">{title.event}</span>
            </h1>
            <p className="hero-tagline">{concept.shortTagline}</p>
          </div>

          <div className="hero-hosts animate-hero-3">
            <span className="hosts-label">{hosts.label}</span>
            <p className="hosts-names">{hosts.names}</p>
          </div>

          <div className="hero-actions animate-hero-4">
            <button
              type="button"
              className="enter-home-btn"
              onClick={onEnterHome}
            >
              <span className="btn-shimmer" aria-hidden="true" />
              <span className="btn-text">{hero.ctaLabel}</span>
              <svg
                className="btn-arrow"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 5v14" />
                <path d="m19 12-7 7-7-7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Architectural Building Showcase Frame — Preserves Entire Building */}
        <div className="hero-visual animate-hero-photo">
          <div className="arch-portal">
            <div className="arch-portal-inner">
              <img
                src={hero.buildingImage}
                alt={hero.buildingAlt}
                className="hero-building-img"
                loading="eager"
                fetchPriority="high"
              />
            </div>

            {/* Warm threshold brass diyas */}
            <div className="portal-diyas" aria-hidden="true">
              <BrassDiya size={46} className="portal-diya-left" />
              <span className="portal-plaque-line" />
              <BrassDiya size={46} className="portal-diya-right" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

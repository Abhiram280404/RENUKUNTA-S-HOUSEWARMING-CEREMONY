import React, { useState } from "react";
import { INVITATION_CONFIG } from "../config/invitationConfig";
import { useReveal } from "../hooks/useReveal";
import { RangoliDivider } from "./TraditionalMotifs";

export function LocationSection() {
  const [ref, visible] = useReveal(0.12);
  const [copied, setCopied] = useState(false);

  const { location } = INVITATION_CONFIG;

  const handleCopyCoordinates = async () => {
    try {
      await navigator.clipboard.writeText(location.coordinates);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable; ignore gracefully
    }
  };

  return (
    <section
      id="location"
      ref={ref}
      className={`section-sandstone location-section reveal-section ${
        visible ? "is-visible" : ""
      }`}
    >
      <div className="container-wide">
        <div className="section-header">
          <p className="section-eyebrow">{location.sectionLabel}</p>
          <h2 className="section-heading">{location.sectionTitle}</h2>
          <RangoliDivider />
        </div>

        <div className="location-grid">
          {/* Left Panel: Complete Venue Address & Google Maps Directions */}
          <div className="location-address-card">
            <div className="address-header">
              <span className="location-pin-badge" aria-hidden="true">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <span className="address-kicker">VENUE ADDRESS</span>
            </div>

            <address className="venue-address">
              {location.addressLines.map((line) => (
                <span key={line} className="address-line">
                  {line}
                </span>
              ))}
            </address>

            <div className="coordinates-box">
              <span className="coord-label">{location.coordinatesLabel}</span>
              <div className="coord-row">
                <code className="coord-value">{location.coordinates}</code>
                <button
                  type="button"
                  onClick={handleCopyCoordinates}
                  className="copy-coord-btn"
                  aria-label="Copy GPS coordinates"
                >
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
            </div>

            <a
              href={location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="directions-btn"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polygon points="3 11 22 2 13 21 11 13 3 11" />
              </svg>
              <span>{location.directionsButtonLabel}</span>
            </a>
          </div>

          {/* Right Panel: Original Untouched QR Code in Ivory & Gold Frame */}
          <div className="location-qr-card">
            <div className="qr-gold-frame">
              <span className="corner-ornament corner-tl" aria-hidden="true" />
              <span className="corner-ornament corner-tr" aria-hidden="true" />
              <span className="corner-ornament corner-bl" aria-hidden="true" />
              <span className="corner-ornament corner-br" aria-hidden="true" />

              <p className="qr-heading">{location.qrTitle}</p>

              {/* Pure white quiet-zone matte preserving exact 1:1 original QR code */}
              <div className="qr-matte">
                <img
                  src={location.qrImage}
                  alt={location.qrAlt}
                  width="240"
                  height="240"
                  className="qr-image"
                />
              </div>

              <p className="qr-caption">{location.qrCaption}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

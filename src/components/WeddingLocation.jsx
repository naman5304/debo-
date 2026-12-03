import React, { useState } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

/**
 * Wedding Location Component
 * Renders the venue address, live Google Maps embed, and quick Open/Copy actions.
 */
export function WeddingLocation() {
  const { location } = weddingConfig;
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(location.fullAddress).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="location-block">
      {location.isTemporary && (
        <div className="temporary-badge" role="note">
          <span>TEMPORARY PLACEHOLDER</span>
          <small>Replace in src/config/weddingConfig.js</small>
        </div>
      )}

      <div className="venue-meta">{location.venueName}</div>
      <p className="venue-address">
        {location.addressLine1}
        <br />
        {location.addressLine2}
      </p>

      <div className="interactive-map-card">
        <div className="map-canvas-area">
          <iframe
            title="Wedding Venue Google Map"
            src={location.googleMapsEmbedUrl}
            className="google-map-iframe"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="map-info-bar map-info-bar-stacked">
          <div>
            <div className="map-info-title">{location.mapCardTitle}</div>
            <div className="map-info-detail">{location.mapCardSubtitle}</div>
          </div>

          <div className="map-action-row">
            <a
              href={location.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="map-bar-btn"
            >
              Open in Maps <ExternalLink size={11} />
            </a>

            <button
              type="button"
              onClick={handleCopyAddress}
              className="map-bar-btn"
            >
              {copied ? (
                <>
                  Copied <Check size={11} />
                </>
              ) : (
                <>
                  Copy Address <Copy size={11} />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

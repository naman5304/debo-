import React, { useState } from 'react';
import { Check, Copy, ExternalLink, MapPin } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

/**
 * Wedding Location Component (Preserves Reference Interactive Venue Card + Map)
 * Reads all venue & map details from `weddingConfig.location` and clearly
 * marks the current placeholder as TEMPORARY for easy future replacement.
 */
export function WeddingLocation() {
  const { location } = weddingConfig;
  const [selectedLandmark, setSelectedLandmark] = useState(location.landmarks[0]);
  const [copied, setCopied] = useState(false);
  const [showLiveEmbed, setShowLiveEmbed] = useState(false);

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
          <a
            href={location.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="map-open-btn"
          >
            Open in Maps <ExternalLink size={11} />
          </a>

          <button
            type="button"
            onClick={handleCopyAddress}
            className="map-open-btn map-copy-btn"
          >
            {copied ? (
              <>
                Copied <Check size={11} />
              </>
            ) : (
              <>
                Address <Copy size={11} />
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setShowLiveEmbed((prev) => !prev)}
            className="map-open-btn map-toggle-btn"
          >
            {showLiveEmbed ? 'Estate View' : 'Google Map'}
          </button>

          {showLiveEmbed ? (
            <iframe
              title="Wedding Venue Google Map"
              src={location.googleMapsEmbedUrl}
              className="google-map-iframe"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <>
              {/* Illustrated Bengali Rajbari Courtyard Estate Map */}
              <svg
                viewBox="0 0 360 225"
                width="100%"
                height="100%"
                style={{ display: 'block' }}
                aria-label="Illustrated Bengali wedding estate map"
              >
                <defs>
                  <linearGradient id="crimsonMapBg" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#3a0712" />
                    <stop offset="100%" stopColor="#560d1b" />
                  </linearGradient>
                  <linearGradient id="lotusPondGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#5d2332" />
                    <stop offset="100%" stopColor="#310d17" />
                  </linearGradient>
                </defs>

                <rect width="360" height="225" fill="url(#crimsonMapBg)" />
                {/* Courtyard lawns & pathways */}
                <path
                  d="M0,122 Q90,98 162,132 T360,108 L360,225 L0,225 Z"
                  fill="rgba(116, 17, 36, 0.55)"
                />
                <path
                  d="M185,0 Q235,55 360,42 L360,0 Z"
                  fill="rgba(116, 17, 36, 0.45)"
                />

                {/* Lotus Pond */}
                <ellipse
                  cx="256"
                  cy="165"
                  rx="64"
                  ry="24"
                  fill="url(#lotusPondGrad)"
                  stroke="rgba(232, 195, 115, 0.4)"
                  strokeWidth="1"
                />
                <ellipse
                  cx="256"
                  cy="165"
                  rx="28"
                  ry="10"
                  fill="none"
                  stroke="rgba(246, 219, 152, 0.48)"
                  strokeWidth="1"
                  className="map-pool-ripple"
                />
                <ellipse
                  cx="256"
                  cy="165"
                  rx="46"
                  ry="16"
                  fill="none"
                  stroke="rgba(246, 219, 152, 0.3)"
                  strokeWidth="0.9"
                  className="map-pool-ripple delay"
                />

                {/* Golden ceremonial walkway */}
                <path
                  d="M-10,196 Q75,180 112,146 T196,105 T324,64"
                  fill="none"
                  stroke="rgba(246, 219, 152, 0.25)"
                  strokeWidth="10"
                  strokeLinecap="round"
                />
                <path
                  d="M-10,196 Q75,180 112,146 T196,105 T324,64"
                  fill="none"
                  stroke="rgba(246, 219, 152, 0.72)"
                  strokeWidth="1.4"
                  strokeDasharray="4 4"
                />

                {/* Rajbari Main Pavilion Silhouette */}
                <rect
                  x="162"
                  y="82"
                  width="54"
                  height="32"
                  rx="4"
                  fill="#7b1325"
                  stroke="#e8c373"
                  strokeWidth="1.3"
                />
                <path
                  d="M170 82 L189 68 L208 82 Z"
                  fill="#9d1b31"
                  stroke="#e8c373"
                  strokeWidth="1.2"
                />
                <text
                  x="189"
                  y="128"
                  textAnchor="middle"
                  fill="#f8dfa0"
                  fontSize="8.5"
                  fontFamily="Montserrat, sans-serif"
                  letterSpacing="1.2"
                >
                  RAJBARI MANDAP
                </text>
              </svg>

              {/* Interactive Pins */}
              {location.landmarks.map((pin) => {
                const isSelected = selectedLandmark.id === pin.id;
                return (
                  <button
                    key={pin.id}
                    type="button"
                    onClick={() => setSelectedLandmark(pin)}
                    className={`map-pin-btn ${isSelected ? 'selected' : ''}`}
                    style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                    aria-label={pin.name}
                  >
                    <span className={`map-pin-dot ${pin.primary ? 'primary' : ''} ${isSelected ? 'map-pin-halo' : ''}`}>
                      <MapPin size={pin.primary ? 15 : 13} />
                    </span>
                  </button>
                );
              })}
            </>
          )}
        </div>

        <div className="map-info-bar">
          <div>
            <div className="map-info-title">{selectedLandmark.name}</div>
            <div className="map-info-detail">{selectedLandmark.detail}</div>
          </div>
          <span className="map-tap-hint">Tap Pins</span>
        </div>
      </div>
    </div>
  );
}

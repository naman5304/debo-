import React, { useEffect, useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';

function computeTimeRemaining(targetIso) {
  const targetMs = new Date(targetIso).getTime();
  const nowMs = Date.now();
  const diff = Math.max(0, targetMs - nowMs);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    days,
    hours,
    minutes,
    seconds,
    isReached: diff === 0,
  };
}

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState(() =>
    computeTimeRemaining(weddingConfig.dateTime.iso)
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(computeTimeRemaining(weddingConfig.dateTime.iso));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const cells = [
    { label: 'Days', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'Hours', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <div className="countdown-container">
      <div className="countdown-grid" role="timer" aria-live="off">
        {cells.map((cell, index) => (
          <div
            key={cell.label}
            className="countdown-cell"
            style={{ animationDelay: `${index * 0.28}s` }}
          >
            <div className="countdown-num">
              <span key={cell.value} className="countdown-tick">
                {cell.value}
              </span>
            </div>
            <div className="countdown-label">{cell.label}</div>
          </div>
        ))}
      </div>

      {weddingConfig.dateTime.isTemporaryDate && (
        <p className="temp-config-note">
          Tentative Date: {weddingConfig.dateTime.formattedFull} (Configurable in{' '}
          <code>weddingConfig.js</code>)
        </p>
      )}
    </div>
  );
}

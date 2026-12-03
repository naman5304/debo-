import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { weddingConfig } from '../config/weddingConfig';
import { GoldenDatePlaque, AlpanaCorner } from './BengaliOrnaments';

/**
 * Opening Cover Page (Exact Visual Reference: Image 1, Bengali Red & Gold Theme)
 *
 * - Entire invitation cover is clickable/tappable.
 * - Pointer-reactive 3D tilt + twinkling stars + floating golden dust.
 * - On click: triggers golden WebGL sparkle burst & authentic 3D hinged
 *   card/door opening animation into the First Invitation Page.
 */
export function OpeningCover({ onOpenStart, onOpenComplete }) {
  const [phase, setPhase] = useState('closed'); // 'closed' | 'opening' | 'opened'
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const sparkCanvasRef = useRef(null);
  const openingFlagRef = useRef(false);

  // Three.js golden sparkle burst & ambient starlight overlay
  useEffect(() => {
    const host = sparkCanvasRef.current;
    if (!host) return;

    const w = host.clientWidth || 400;
    const h = host.clientHeight || 800;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 40);
    camera.position.z = 5;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }

    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    host.innerHTML = '';
    host.appendChild(renderer.domElement);

    // Ambient floating golden fireflies
    const ambientCount = 48;
    const ambientPos = new Float32Array(ambientCount * 3);
    const ambientSeeds = [];
    for (let i = 0; i < ambientCount; i++) {
      ambientPos[i * 3] = (Math.random() - 0.5) * 4.5;
      ambientPos[i * 3 + 1] = (Math.random() - 0.5) * 7.5;
      ambientPos[i * 3 + 2] = (Math.random() - 0.5) * 1.5;
      ambientSeeds.push({
        vy: 0.08 + Math.random() * 0.18,
        phase: Math.random() * Math.PI * 2,
      });
    }
    const ambientGeo = new THREE.BufferGeometry();
    ambientGeo.setAttribute('position', new THREE.BufferAttribute(ambientPos, 3));
    const ambientMat = new THREE.PointsMaterial({
      color: '#ffe599',
      size: 0.06,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    scene.add(new THREE.Points(ambientGeo, ambientMat));

    // Burst golden particles triggered when cover is clicked
    const burstCount = 190;
    const burstPos = new Float32Array(burstCount * 3);
    const burstVel = [];
    for (let i = 0; i < burstCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const r = Math.random() * 0.14;
      burstPos[i * 3] = Math.cos(theta) * r;
      burstPos[i * 3 + 1] = Math.sin(theta) * r;
      burstPos[i * 3 + 2] = 0.1;
      burstVel.push({
        vx: Math.cos(theta) * (0.65 + Math.random() * 2.1),
        vy: Math.sin(theta) * (0.65 + Math.random() * 2.1) + 0.2,
        vz: 0.6 + Math.random() * 2.2,
      });
    }
    const burstGeo = new THREE.BufferGeometry();
    burstGeo.setAttribute('position', new THREE.BufferAttribute(burstPos, 3));
    const burstMat = new THREE.PointsMaterial({
      color: '#ffdf88',
      size: 0.075,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    scene.add(new THREE.Points(burstGeo, burstMat));

    const handleResize = () => {
      if (!host) return;
      const nw = host.clientWidth || 400;
      const nh = host.clientHeight || 800;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let burstProgress = 0;
    let frameId = 0;

    const tick = () => {
      frameId = requestAnimationFrame(tick);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      const ambArr = ambientGeo.attributes.position.array;
      for (let i = 0; i < ambientCount; i++) {
        ambArr[i * 3 + 1] += ambientSeeds[i].vy * dt;
        ambArr[i * 3] += Math.sin(t * 1.1 + ambientSeeds[i].phase) * 0.06 * dt;
        if (ambArr[i * 3 + 1] > 3.8) ambArr[i * 3 + 1] = -3.8;
      }
      ambientGeo.attributes.position.needsUpdate = true;
      ambientMat.opacity = 0.55 + Math.sin(t * 2.2) * 0.25;

      if (openingFlagRef.current) {
        burstProgress = Math.min(1, burstProgress + dt * 0.72);
        const bArr = burstGeo.attributes.position.array;
        for (let i = 0; i < burstCount; i++) {
          bArr[i * 3] += burstVel[i].vx * dt;
          bArr[i * 3 + 1] += burstVel[i].vy * dt;
          bArr[i * 3 + 2] += burstVel[i].vz * dt;
        }
        burstGeo.attributes.position.needsUpdate = true;
        burstMat.opacity = Math.sin(Math.min(1, burstProgress * 1.1) * Math.PI) * 0.95;
      }

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      ambientGeo.dispose();
      ambientMat.dispose();
      burstGeo.dispose();
      burstMat.dispose();
      renderer.dispose();
    };
  }, []);

  const handlePointerMove = (e) => {
    if (phase !== 'closed') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setTilt({
      rx: Math.max(-5, Math.min(5, -ny * 4.2)),
      ry: Math.max(-5, Math.min(5, nx * 4.5)),
    });
  };

  const handlePointerLeave = () => {
    if (phase === 'closed') {
      setTilt({ rx: 0, ry: 0 });
    }
  };

  const handleOpen = () => {
    if (phase !== 'closed') return;
    openingFlagRef.current = true;
    setPhase('opening');
    setTilt({ rx: 0, ry: 0 });
    onOpenStart?.();

    // Smoothly transition into the First Invitation Page as the 3D doors part
    setTimeout(() => {
      setPhase('opened');
      onOpenComplete?.();
    }, 1450);
  };

  if (phase === 'opened') return null;

  return (
    <div
      className={`cover-stage ${phase === 'opening' ? 'is-opening' : ''}`}
      onClick={handleOpen}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleOpen();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label="Click anywhere to open the Bengali wedding invitation"
    >
      {/* Golden radiant glow revealed behind the parting 3D invitation cover */}
      <div className="cover-inner-glow" aria-hidden="true" />

      {/* 3D Tiltable Card Wrapper */}
      <div
        className="cover-3d-card"
        style={
          phase === 'closed'
            ? {
                transform: `perspective(1400px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }
            : undefined
        }
      >
        {/* Two-fold 3D Crimson & Gold Doors / Card Leaves (Split cleanly on open) */}
        <div className="cover-door cover-door-left">
          <div className="cover-door-inner">
            <img
              src="/assets/cover-palace-bengali.jpg"
              alt=""
              className="cover-bg-img cover-bg-left"
              draggable={false}
            />
          </div>
          <div className="cover-door-gold-seam" />
        </div>

        <div className="cover-door cover-door-right">
          <div className="cover-door-inner">
            <img
              src="/assets/cover-palace-bengali.jpg"
              alt=""
              className="cover-bg-img cover-bg-right"
              draggable={false}
            />
          </div>
          <div className="cover-door-gold-seam" />
        </div>

        {/* Ornamental Gold Frame Borders & Alpana Corners */}
        <div className="cover-frame-border" aria-hidden="true">
          <AlpanaCorner position="top-left" />
          <AlpanaCorner position="top-right" />
          <AlpanaCorner position="bottom-left" />
          <AlpanaCorner position="bottom-right" />
        </div>

        {/* Cover Typography & Elements matching Image 1 Exact Proportions */}
        <div className="cover-overlay-content">
          <div className="cover-top-group">
            <p className="cover-save-date">SAVE THE DATE</p>
            <h1 className="cover-couple-script">
              <span>{weddingConfig.couple.brideDisplay}</span>
              <span className="cover-amp">&amp;</span>
              <span>{weddingConfig.couple.groomDisplay}</span>
            </h1>

            <GoldenDatePlaque
              month={weddingConfig.dateTime.month}
              day={weddingConfig.dateTime.day}
              weekday={weddingConfig.dateTime.weekday}
              year={weddingConfig.dateTime.year}
              subline={weddingConfig.couple.auspiciousMantra}
            />
          </div>

          {/* Bengali Bride & Groom standing gracefully at the palace courtyard */}
          <div className="cover-couple-wrap">
            <div className="cover-couple-halo" aria-hidden="true" />
            <img
              src="/assets/bengali-couple.png"
              alt="Bengali Bride and Groom in traditional wedding attire"
              className="cover-couple-img"
              draggable={false}
            />
          </div>

          <div className="cover-tap-cta">
            <span className="cover-tap-dot" />
            <span>Tap Invitation to Open</span>
            <span className="cover-tap-dot" />
          </div>
        </div>
      </div>

      {/* Three.js Golden Sparkle & Starlight Layer */}
      <div ref={sparkCanvasRef} className="cover-spark-canvas" aria-hidden="true" />
    </div>
  );
}

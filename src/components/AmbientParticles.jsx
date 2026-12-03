import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Three.js Ambient Floating Petals & Golden Sparkles
 * Preserves the signature 3D floating petal particle feel of the reference
 * site, styled with crimson rose/hibiscus petals and warm gold sparkles.
 */
export function AmbientParticles({ scrollProgress = 0 }) {
  const containerRef = useRef(null);
  const scrollRef = useRef(scrollProgress);

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 800;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 30);
    camera.position.z = 8;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const keyLight = new THREE.DirectionalLight('#ffe8b8', 1.35);
    keyLight.position.set(2, 4, 5);
    scene.add(keyLight);
    scene.add(new THREE.AmbientLight('#ffd9a0', 0.9));

    // Petal geometry (soft rose/marigold petal shape)
    const petalShape = new THREE.Shape();
    petalShape.moveTo(0, 0);
    petalShape.bezierCurveTo(0.08, 0.08, 0.11, 0.22, 0, 0.28);
    petalShape.bezierCurveTo(-0.11, 0.22, -0.08, 0.08, 0, 0);

    const petalGeo = new THREE.ShapeGeometry(petalShape, 8);
    const petalPalette = ['#c91e3a', '#e04f5f', '#f4b942', '#ffd984', '#a81228'];
    const petals = [];

    for (let i = 0; i < 26; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: petalPalette[i % petalPalette.length],
        roughness: 0.42,
        metalness: i % 3 === 2 ? 0.35 : 0.08,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.72,
      });

      const mesh = new THREE.Mesh(petalGeo, mat);
      const scale = 0.48 + Math.random() * 0.55;
      mesh.scale.setScalar(scale);
      mesh.position.set(
        (Math.random() - 0.5) * 7.2,
        (Math.random() - 0.5) * 11,
        (Math.random() - 0.5) * 3
      );
      mesh.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );

      scene.add(mesh);
      petals.push({
        mesh,
        fallSpeed: 0.22 + Math.random() * 0.35,
        swayFreq: 0.55 + Math.random() * 0.85,
        swayAmp: 0.22 + Math.random() * 0.4,
        phase: Math.random() * Math.PI * 2,
        rotSpeedX: (Math.random() - 0.5) * 0.8,
        rotSpeedY: (Math.random() - 0.5) * 0.9,
      });
    }

    // Gentle golden sparkle dust
    const sparkCount = 42;
    const sparkPositions = new Float32Array(sparkCount * 3);
    const sparkSeeds = [];
    for (let i = 0; i < sparkCount; i++) {
      sparkPositions[i * 3] = (Math.random() - 0.5) * 7.5;
      sparkPositions[i * 3 + 1] = (Math.random() - 0.5) * 11;
      sparkPositions[i * 3 + 2] = (Math.random() - 0.5) * 2.5;
      sparkSeeds.push({
        speed: 0.1 + Math.random() * 0.2,
        phase: Math.random() * Math.PI * 2,
      });
    }
    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPositions, 3));
    const sparkMat = new THREE.PointsMaterial({
      color: '#ffe39a',
      size: 0.06,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const sparks = new THREE.Points(sparkGeo, sparkMat);
    scene.add(sparks);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 400;
      const h = container.clientHeight || 800;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      const scrollBoost = scrollRef.current * 0.45;

      for (const p of petals) {
        p.mesh.position.y -= (p.fallSpeed + scrollBoost) * dt;
        p.mesh.position.x += Math.sin(elapsed * p.swayFreq + p.phase) * p.swayAmp * dt;
        p.mesh.rotation.x += p.rotSpeedX * dt;
        p.mesh.rotation.y += p.rotSpeedY * dt;

        if (p.mesh.position.y < -5.8) {
          p.mesh.position.y = 5.8;
          p.mesh.position.x = (Math.random() - 0.5) * 7.2;
        }
      }

      const arr = sparkGeo.attributes.position.array;
      for (let i = 0; i < sparkCount; i++) {
        arr[i * 3 + 1] += sparkSeeds[i].speed * dt;
        arr[i * 3] += Math.sin(elapsed + sparkSeeds[i].phase) * 0.04 * dt;
        if (arr[i * 3 + 1] > 5.8) {
          arr[i * 3 + 1] = -5.8;
        }
      }
      sparkGeo.attributes.position.needsUpdate = true;
      sparkMat.opacity = 0.5 + Math.sin(elapsed * 1.6) * 0.22;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      petalGeo.dispose();
      sparkGeo.dispose();
      sparkMat.dispose();
      petals.forEach((p) => p.mesh.material.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 8,
        overflow: 'hidden',
      }}
    />
  );
}

"use client";

import React, { useState, useRef, useEffect, MouseEvent, TouchEvent } from "react";

interface ThreeDTiltProps {
  children: React.ReactNode;
  className?: string;
}

export default function ThreeDTilt({ children, className = "" }: ThreeDTiltProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transformStyle, setTransformStyle] = useState("");
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [shineStyle, setShineStyle] = useState({
    opacity: 0,
    background: "radial-gradient(circle, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 80%)",
  });

  // ── Reduced-motion check ──
  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mql.matches);

    const handler = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  // ── Shared tilt logic ──
  const applyTilt = (clientX: number, clientY: number) => {
    if (prefersReducedMotion) return;

    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = clientX - rect.left;
    const mouseY = clientY - rect.top;

    // Calculate rotation (-10deg to 10deg)
    const rotateY = ((mouseX / width) - 0.5) * 10;
    const rotateX = (0.5 - (mouseY / height)) * 10;

    setTransformStyle(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1.015)`);

    // Calculate dynamic gradient reflection (gold/white glare)
    const shineX = (mouseX / width) * 100;
    const shineY = (mouseY / height) * 100;
    setShineStyle({
      opacity: 1,
      background: `radial-gradient(circle at ${shineX}% ${shineY}%, rgba(212, 175, 55, 0.12) 0%, rgba(255, 255, 255, 0.05) 50%, rgba(255, 255, 255, 0) 80%)`,
    });
  };

  const resetTilt = () => {
    setTransformStyle("perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)");
    setShineStyle((prev) => ({ ...prev, opacity: 0 }));
  };

  // ── Mouse handlers ──
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    applyTilt(e.clientX, e.clientY);
  };

  const handleMouseLeave = () => {
    resetTilt();
  };

  // ── Touch handlers ──
  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (touch) {
      applyTilt(touch.clientX, touch.clientY);
    }
  };

  const handleTouchEnd = () => {
    resetTilt();
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      style={{
        transform: prefersReducedMotion ? undefined : transformStyle,
        transition: "transform 0.15s ease-out, box-shadow 0.15s ease-out",
        transformStyle: "preserve-3d",
      }}
      className={`relative overflow-hidden transition-all duration-300 ${className}`}
    >
      {/* Glare/Shine layer */}
      <div
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        style={prefersReducedMotion ? { opacity: 0 } : shineStyle}
      />
      {/* Inner wrapper to support child translateZ effects */}
      <div style={{ transform: "translateZ(15px)", transformStyle: "preserve-3d" }} className="h-full w-full">
        {children}
      </div>
    </div>
  );
}

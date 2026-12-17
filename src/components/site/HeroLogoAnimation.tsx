"use client";

import { useEffect, useId, useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";
import styles from "./HeroLogoAnimation.module.css";
import { NETBOTS_EDGES, NETBOTS_NODES } from "./networkLogoGeometry";

const LOOP_INTERVAL_MS = 8800; // 8.0s animation + 0.8s clean hold before next cycle

type NodeStyle = CSSProperties & {
  "--dx": string;
  "--dy": string;
  "--delay": string;
};

type EdgeStyle = CSSProperties & {
  "--line-delay": string;
};

const nodeStyle = (dx: string, dy: string, delay: string): NodeStyle => ({
  "--dx": dx,
  "--dy": dy,
  "--delay": delay,
});

const edgeStyle = (delay: string): EdgeStyle => ({
  "--line-delay": delay,
});

export type HeroLogoAnimationProps = {
  variant?: "hero" | "watermark";
  theme?: "dark" | "light";
  className?: string;
  initialDelayMs?: number;
};

export function HeroLogoAnimation({
  variant = "hero",
  theme = "dark",
  className,
  initialDelayMs = 0,
}: HeroLogoAnimationProps) {
  const [cycle, setCycle] = useState(0);
  const uid = useId().replace(/:/g, "");
  const sweepGradId = `sweep-${uid}`;
  const glowFilterId = `glow-${uid}`;
  const isWatermark = variant === "watermark";

  useEffect(() => {
    let intervalId: ReturnType<typeof setInterval> | undefined;
    const startTimer = setTimeout(() => {
      if (initialDelayMs > 0) {
        setCycle((prev) => prev + 1);
      }
      intervalId = setInterval(() => {
        setCycle((prev) => prev + 1);
      }, LOOP_INTERVAL_MS);
    }, initialDelayMs);

    return () => {
      clearTimeout(startTimer);
      if (intervalId) clearInterval(intervalId);
    };
  }, [initialDelayMs]);

  return (
    <div
      className={cn(
        isWatermark ? styles.watermarkStage : styles.stage,
        theme === "light" && styles.themeLight,
        className,
      )}
      aria-label={isWatermark ? undefined : "NetBots Interactive Network Architecture Animation"}
      aria-hidden={isWatermark ? true : undefined}
    >
      <div key={cycle} className={`absolute inset-0 flex items-center justify-center ${styles.active}`}>
        {/* Phase 1: Holographic Coordinate Grid */}
        <div className={styles.holoGrid} />

        {/* Phase 1: Futuristic Radar & Crosshairs HUD */}
        <svg className={styles.hudSvg} viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id={sweepGradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00D2FF" stopOpacity="0" />
              <stop offset="100%" stopColor="#00D2FF" stopOpacity="0.45" />
            </linearGradient>
          </defs>

          <line x1="600" y1="50" x2="600" y2="850" stroke="#00D2FF" strokeWidth="1" strokeDasharray="6 8" opacity="0.28" />
          <line x1="120" y1="450" x2="1080" y2="450" stroke="#00D2FF" strokeWidth="1" strokeDasharray="6 8" opacity="0.28" />

          <circle className={styles.radarRingOuter} cx="600" cy="450" r="345" fill="none" stroke="#00D2FF" strokeWidth="1.5" strokeDasharray="18 12 4 12" opacity="0.32" />
          <circle className={styles.radarRingInner} cx="600" cy="450" r="260" fill="none" stroke="#3B82F6" strokeWidth="1" strokeDasharray="4 10" opacity="0.28" />

          <path className={styles.radarSweep} d="M 600 450 L 600 105 A 345 345 0 0 1 844 206 Z" fill={`url(#${sweepGradId})`} opacity="0" />

          {!isWatermark ? (
            <g stroke="#00D2FF" strokeWidth="1.5" fill="none" opacity="0.4">
              <path d="M 55 85 L 55 55 L 85 55" />
              <path d="M 1145 85 L 1145 55 L 1115 55" />
              <path d="M 55 815 L 55 845 L 85 845" />
              <path d="M 1145 815 L 1145 845 L 1115 845" />
            </g>
          ) : null}
        </svg>

        {/* Centered 18-Node Network Logo */}
        <div className={styles.logoContainer}>
          <svg
            className={styles.logoSvg}
            viewBox="0 0 1000 1000"
            xmlns="http://www.w3.org/2000/svg"
            role={isWatermark ? undefined : "img"}
            aria-label={isWatermark ? undefined : "NetBots 18-Node Network Logo"}
          >
            <defs>
              <filter id={glowFilterId} x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="7" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <circle className={styles.completionRing} cx="500" cy="500" r="460" />

            <g>
              {NETBOTS_EDGES.map((edge, idx) => (
                <g key={idx}>
                  <line
                    className={styles.edgeNavy}
                    x1={edge.x1}
                    y1={edge.y1}
                    x2={edge.x2}
                    y2={edge.y2}
                    pathLength={100}
                    style={edgeStyle(edge.delay)}
                  />
                  <line
                    className={styles.edgeLaser}
                    x1={edge.x1}
                    y1={edge.y1}
                    x2={edge.x2}
                    y2={edge.y2}
                    pathLength={100}
                    filter={`url(#${glowFilterId})`}
                    style={edgeStyle(edge.delay)}
                  />
                </g>
              ))}
            </g>

            <g>
              {NETBOTS_NODES.map((node, idx) => (
                <g key={idx} className={styles.nodeGroup} style={nodeStyle(node.dx, node.dy, node.delay)}>
                  <circle className={styles.nodeRing} cx={node.cx} cy={node.cy} r={node.r} />
                  <circle className={styles.nodeCore} cx={node.cx} cy={node.cy} r={node.r} />
                </g>
              ))}
            </g>
          </svg>
        </div>

        {/* Phase 4: Futuristic Light Sweep Overlay */}
        {!isWatermark ? <div className={styles.lightSweepOverlay} /> : null}
      </div>
    </div>
  );
}

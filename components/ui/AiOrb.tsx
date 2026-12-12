'use client'

import styles from '@/styles/ui/AiOrb.module.css'

export type OrbState = 'idle' | 'hover' | 'thinking' | 'speaking' | 'error'
export type OrbSize = 'sm' | 'md' | 'lg'

interface AiOrbProps {
  state?: OrbState
  size?: OrbSize
  className?: string
}

const STATE_CLASS_MAP: Record<OrbState, string> = {
  idle: styles.stateIdle,
  hover: styles.stateHover,
  thinking: styles.stateThinking,
  speaking: styles.stateSpeaking,
  error: styles.stateError,
}

const SIZE_CLASS_MAP: Record<OrbSize, string> = {
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
}

export default function AiOrb({
  state = 'idle',
  size = 'lg',
  className = '',
}: AiOrbProps) {
  return (
    <span
      className={`${styles.orbRoot} ${SIZE_CLASS_MAP[size]} ${STATE_CLASS_MAP[state]} ${className}`}
      aria-hidden="true"
    >
      {/* Ambient Holographic Halo */}
      <span className={styles.halo} />

      {/* Outer Counter-Rotating Energy Rings (SVG) */}
      <svg
        className={`${styles.ringSvg} ${styles.ringOuter}`}
        viewBox="0 0 100 100"
        fill="none"
      >
        <defs>
          <linearGradient id="orbRingGradA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <circle
          cx="50"
          cy="50"
          r="46"
          stroke="url(#orbRingGradA)"
          strokeWidth="1.6"
          strokeDasharray="48 18 16 18"
          strokeLinecap="round"
        />
      </svg>

      <svg
        className={`${styles.ringSvg} ${styles.ringInner}`}
        viewBox="0 0 100 100"
        fill="none"
      >
        <defs>
          <linearGradient id="orbRingGradB" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.85" />
          </linearGradient>
        </defs>
        <circle
          cx="50"
          cy="50"
          r="39"
          stroke="url(#orbRingGradB)"
          strokeWidth="1.25"
          strokeDasharray="24 22 10 22"
          strokeLinecap="round"
        />
      </svg>

      {/* Orbiting Micro-Particles */}
      <span className={`${styles.particle} ${styles.particle1}`} />
      <span className={`${styles.particle} ${styles.particle2}`} />
      <span className={`${styles.particle} ${styles.particle3}`} />

      {/* Neural Pulse Wave (active in thinking) */}
      <span className={styles.neuralWave} />

      {/* 3D Spherical Core */}
      <span className={styles.sphere}>
        <span className={styles.plasmaLayer} />
        <span className={styles.specular} />
        <span className={styles.rimGlow} />

        {/* Sound-Wave Bars (active in speaking) */}
        <span className={styles.voiceBars}>
          <span className={styles.voiceBar} />
          <span className={styles.voiceBar} />
          <span className={styles.voiceBar} />
          <span className={styles.voiceBar} />
          <span className={styles.voiceBar} />
        </span>
      </span>
    </span>
  )
}

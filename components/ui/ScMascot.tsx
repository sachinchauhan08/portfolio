'use client'

import styles from '@/styles/ui/ScMascot.module.css'

export type MascotState =
  | 'entrance'
  | 'idle'
  | 'welcome'
  | 'listening'
  | 'thinking'
  | 'speaking'
  | 'happy'
  | 'goodbye'

export type MascotSize = 'launcher' | 'stage'

interface ScMascotProps {
  state?: MascotState
  size?: MascotSize
  className?: string
}

const STATE_CLASS: Record<MascotState, string> = {
  entrance: styles.stateEntrance,
  idle: styles.stateIdle,
  welcome: styles.stateWelcome,
  listening: styles.stateListening,
  thinking: styles.stateThinking,
  speaking: styles.stateSpeaking,
  happy: styles.stateHappy,
  goodbye: styles.stateGoodbye,
}

export default function ScMascot({
  state = 'idle',
  size = 'stage',
  className = '',
}: ScMascotProps) {
  const isHappyEyes = state === 'welcome' || state === 'happy' || state === 'goodbye'
  const isThinking = state === 'thinking'
  const isSpeaking = state === 'speaking'
  const isListening = state === 'listening'

  return (
    <div
      className={`${styles.mascotRoot} ${
        size === 'launcher' ? styles.sizeLauncher : styles.sizeStage
      } ${STATE_CLASS[state]} ${className}`}
      aria-hidden="true"
    >
      {/* Floating Ground Shadow */}
      <div className={styles.groundShadow} />

      {/* Main Articulated 3D Cartoon SVG */}
      <svg
        className={styles.svgBody}
        viewBox="0 0 140 156"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* 3D Ceramic-Glossy Shell Gradient */}
          <radialGradient id="scShellGrad" cx="34%" cy="24%" r="76%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="48%" stopColor="#e2e8f0" />
            <stop offset="84%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#64748b" />
          </radialGradient>

          {/* Torso 3D Gradient */}
          <radialGradient id="scTorsoGrad" cx="35%" cy="25%" r="75%">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="52%" stopColor="#cbd5e1" />
            <stop offset="100%" stopColor="#475569" />
          </radialGradient>

          {/* Deep Obsidian Glass Visor */}
          <linearGradient id="scVisorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="55%" stopColor="#070b14" />
            <stop offset="100%" stopColor="#1e1b4b" />
          </linearGradient>

          {/* Blue-Violet-Cyan Accent Gradient */}
          <linearGradient id="scAccentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="52%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>

          {/* Thruster Glow */}
          <radialGradient id="scThrusterGrad" cx="50%" cy="20%" r="80%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
          </radialGradient>

          {/* Soft Visor Reflection */}
          <linearGradient id="scGlassShine" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.34" />
            <stop offset="60%" stopColor="#ffffff" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Hover Thruster Aura */}
        <g className={styles.thrusterGroup}>
          <ellipse cx="70" cy="138" rx="22" ry="9" fill="url(#scThrusterGrad)" />
          <ellipse cx="70" cy="132" rx="12" ry="3.5" fill="#22d3ee" opacity="0.75" />
        </g>

        {/* Left Arm */}
        <g className={styles.leftArm}>
          <rect
            x="22"
            y="84"
            width="15"
            height="28"
            rx="7.5"
            fill="url(#scShellGrad)"
            stroke="url(#scAccentGrad)"
            strokeWidth="1.2"
          />
          <circle cx="29.5" cy="111" r="6" fill="url(#scAccentGrad)" />
        </g>

        {/* Right Arm (Waves in Welcome & Goodbye) */}
        <g className={styles.rightArm}>
          <rect
            x="103"
            y="84"
            width="15"
            height="28"
            rx="7.5"
            fill="url(#scShellGrad)"
            stroke="url(#scAccentGrad)"
            strokeWidth="1.2"
          />
          <circle cx="110.5" cy="111" r="6" fill="url(#scAccentGrad)" />
        </g>

        {/* Futuristic Compact Torso */}
        <g className={styles.torsoGroup}>
          <rect
            x="40"
            y="80"
            width="60"
            height="48"
            rx="22"
            fill="url(#scTorsoGrad)"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="1.2"
          />

          {/* Subtle Collar Trim */}
          <path
            d="M49 84 Q70 91 91 84"
            stroke="url(#scAccentGrad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.85"
          />

          {/* SC Monogram Chest Core */}
          <rect
            x="53"
            y="94"
            width="34"
            height="20"
            rx="10"
            fill="#0b1020"
            stroke="url(#scAccentGrad)"
            strokeWidth="1.6"
          />
          <text
            x="70"
            y="108"
            textAnchor="middle"
            fill="#e0f2fe"
            fontSize="11"
            fontWeight="800"
            letterSpacing="1.2"
            className={styles.scMonogram}
          >
            SC
          </text>
        </g>

        {/* Head Assembly (Tilts in Thinking, Bobs in Idle/Speaking) */}
        <g className={styles.headGroup}>
          {/* Antenna */}
          <line
            x1="70"
            y1="24"
            x2="70"
            y2="13"
            stroke="url(#scAccentGrad)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle
            cx="70"
            cy="11"
            r="5.2"
            fill="url(#scAccentGrad)"
            className={styles.antennaTip}
          />
          <circle cx="68.5" cy="9.5" r="1.6" fill="#ffffff" opacity="0.85" />

          {/* Ear Pods */}
          <rect x="20" y="42" width="10" height="22" rx="5" fill="url(#scAccentGrad)" />
          <rect x="110" y="42" width="10" height="22" rx="5" fill="url(#scAccentGrad)" />

          {/* 3D Rounded Head Shell */}
          <rect
            x="27"
            y="22"
            width="86"
            height="62"
            rx="28"
            fill="url(#scShellGrad)"
            stroke="rgba(255,255,255,0.65)"
            strokeWidth="1.4"
          />

          {/* Glass Face Visor */}
          <rect
            x="35"
            y="30"
            width="70"
            height="44"
            rx="20"
            fill="url(#scVisorGrad)"
            stroke="url(#scAccentGrad)"
            strokeWidth="1.4"
          />

          {/* Specular Glass Reflection */}
          <path
            d="M42 36 Q70 31 96 37 L92 48 Q68 42 40 47 Z"
            fill="url(#scGlassShine)"
          />

          {/* Expressive Eyes */}
          <g className={styles.eyesGroup}>
            {isHappyEyes ? (
              <>
                <path
                  d="M48 50 Q54 42 60 50"
                  stroke="#22d3ee"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M80 50 Q86 42 92 50"
                  stroke="#22d3ee"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  fill="none"
                />
              </>
            ) : (
              <>
                {/* Left Eye */}
                <g className={styles.eyeBlink}>
                  <ellipse
                    cx={isThinking ? 56 : 54}
                    cy={isThinking ? 46 : 49}
                    rx={isListening ? 6.2 : 5.5}
                    ry={isListening ? 7.4 : 6.6}
                    fill="#22d3ee"
                  />
                  <circle
                    cx={isThinking ? 57.5 : 55.5}
                    cy={isThinking ? 43.8 : 46.5}
                    r="2"
                    fill="#ffffff"
                  />
                </g>

                {/* Right Eye */}
                <g className={styles.eyeBlink}>
                  <ellipse
                    cx={isThinking ? 88 : 86}
                    cy={isThinking ? 46 : 49}
                    rx={isListening ? 6.2 : 5.5}
                    ry={isListening ? 7.4 : 6.6}
                    fill="#22d3ee"
                  />
                  <circle
                    cx={isThinking ? 89.5 : 87.5}
                    cy={isThinking ? 43.8 : 46.5}
                    r="2"
                    fill="#ffffff"
                  />
                </g>
              </>
            )}
          </g>

          {/* Expressive Mouth */}
          <g className={styles.mouthGroup}>
            {isSpeaking ? (
              <ellipse
                cx="70"
                cy="62"
                rx="7.5"
                ry="4.2"
                fill="#38bdf8"
                className={styles.speakingMouth}
              />
            ) : isThinking ? (
              <line
                x1="64"
                y1="62"
                x2="76"
                y2="61"
                stroke="#818cf8"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            ) : isHappyEyes ? (
              <path
                d="M61 59 Q70 68 79 59"
                stroke="#22d3ee"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
            ) : (
              <path
                d="M63 60 Q70 65 77 60"
                stroke="#38bdf8"
                strokeWidth="2.6"
                strokeLinecap="round"
                fill="none"
              />
            )}
          </g>

          {/* Subtle Cheek Glow */}
          <ellipse cx="44" cy="59" rx="4" ry="2.2" fill="#8b5cf6" opacity="0.45" />
          <ellipse cx="96" cy="59" rx="4" ry="2.2" fill="#8b5cf6" opacity="0.45" />
        </g>

        {/* Thinking Spark Dots */}
        {isThinking && (
          <g className={styles.thinkingDots}>
            <circle cx="95" cy="14" r="2.2" fill="#22d3ee" className={styles.thinkDot1} />
            <circle cx="104" cy="10" r="2.6" fill="#3b82f6" className={styles.thinkDot2} />
            <circle cx="114" cy="7" r="3" fill="#8b5cf6" className={styles.thinkDot3} />
          </g>
        )}
      </svg>
    </div>
  )
}

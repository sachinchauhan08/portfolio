'use client';

import styles from './ObsidianLime.module.css';

const BAR_ITEMS = [
  { label: '01', cls: styles.barH42, tone: '' },
  { label: '02', cls: styles.barH58, tone: '' },
  { label: '03', cls: styles.barH76, tone: styles.barFillEmerald },
  { label: '04', cls: styles.barH64, tone: '' },
  { label: '05', cls: styles.barH92, tone: styles.barFillLime },
  { label: '06', cls: styles.barH50, tone: '' },
  { label: '07', cls: styles.barH84, tone: styles.barFillEmerald },
  { label: '08', cls: styles.barH96, tone: styles.barFillLime },
];

const TOKEN_SWATCHES = [
  { name: 'NEON LIME', hex: '#CCFF00', chipCls: styles.chipLime },
  { name: 'EMERALD GLOW', hex: '#10B981', chipCls: styles.chipEmerald },
  { name: 'OBSIDIAN', hex: '#0C0C0C', chipCls: styles.chipObsidian },
  { name: 'PRIMARY INK', hex: '#EBEBEB', chipCls: styles.chipWhite },
];

const METHOD_STEPS = [
  {
    num: '01',
    title: 'Obsidian Surface Hierarchy',
    desc: 'Deep #000000 outer frame nesting a #0C0C0C shell so elevation reads through luminance and 16px glass blur.',
  },
  {
    num: '02',
    title: 'High-Contrast Lime Telemetry',
    desc: 'Reserve #CCFF00 strictly for active states, cursors, primary actions, and live telemetry pulses.',
  },
  {
    num: '03',
    title: 'Hardware-Grade Radii & Noise',
    desc: '2.5rem+ shell curvature paired with 60px technical grids and 15% fractal noise to eliminate flat dark surfaces.',
  },
];

export default function ObsidianLimeLanding() {
  return (
    <div className={styles.viewport}>
      <div className={styles.shell}>
        {/* Ambient Depth Layers */}
        <div className={styles.gridOverlay} aria-hidden="true" />
        <div className={styles.noiseOverlay} aria-hidden="true" />
        <div className={styles.glowSphereLime} aria-hidden="true" />
        <div className={styles.glowSphereEmerald} aria-hidden="true" />

        {/* ─── Navigation ─────────────────────────────────────────────────── */}
        <header className={styles.header}>
          <a href="#hero" className={styles.logoBox} aria-label="SUPER Home">
            S
          </a>

          <nav className={styles.navPill} aria-label="Primary">
            <a href="#hero" className={styles.navLink}>Overview</a>
            <a href="#bento" className={styles.navLink}>Architecture</a>
            <a href="#methodology" className={styles.navLink}>Methodology</a>
            <a href="#footer" className={styles.navLink}>Deploy</a>
          </nav>

          <div className={styles.headerRight}>
            <div className={styles.statusTag}>
              <span className={styles.statusDot} aria-hidden="true" />
              <span>SYS.ONLINE // V4.2</span>
            </div>
            <a href="#footer" className={styles.headerBtn}>
              Launch Shell
            </a>
          </div>
        </header>

        <main>
          {/* ─── Hero Section (12-col Split) ──────────────────────────────── */}
          <section id="hero" className={styles.hero} aria-label="Obsidian and Lime Hero">
            <div className={styles.heroLeft}>
              <span className={`${styles.mono} ${styles.aiLabel}`}>
                AI-DRIVEN INTERFACE SYSTEM · 16PX GLASS
              </span>

              <h1 className={styles.heroTitle}>
                BUILD AT{' '}
                <span className={styles.heroItalicGradient}>HYPER</span>{' '}
                CONTRAST.
              </h1>

              <p className={styles.heroSub}>
                An Obsidian &amp; Lime glassmorphism design system engineered for
                autonomous product surfaces, high-contrast telemetry, and
                hardware-grade bento layouts.
              </p>

              <div className={styles.heroActions}>
                <a href="#bento" className={styles.neonButton}>
                  Explore Bento System
                </a>
                <span className={`${styles.mono} ${styles.heroMeta}`}>
                  SPACE GROTESK · JETBRAINS MONO
                </span>
              </div>
            </div>

            <div className={styles.heroRight}>
              <div className={styles.mockupShell}>
                <div className={styles.mockupHeader}>
                  <div className={styles.mockupDots} aria-hidden="true">
                    <span className={`${styles.mockupDot} ${styles.mockupDotLime}`} />
                    <span className={styles.mockupDot} />
                    <span className={styles.mockupDot} />
                  </div>
                  <span className={styles.mono}>NODE // 08-OBSIDIAN</span>
                </div>

                <div className={styles.glassFloatCard}>
                  <span className={styles.mono}>INFERENCE THROUGHPUT</span>
                  <div className={styles.cardMetricRow}>
                    <span className={styles.cardBigNum}>99.4%</span>
                    <span className={styles.cardEmerald}>+18.2% EMERALD</span>
                  </div>
                </div>

                <div className={`${styles.glassFloatCard} ${styles.glassFloatCardDelayed}`}>
                  <span className={styles.mono}>SURFACE BLUR / CONTRAST</span>
                  <div className={styles.cardMetricRow}>
                    <span className={styles.cardBigNum}>16PX</span>
                    <span className={styles.mono}>RGBA(255,255,255,0.03)</span>
                  </div>
                </div>

                <span className={styles.aiCursorBadge} aria-hidden="true">
                  AI CURSOR · LIVE
                </span>
              </div>
            </div>
          </section>

          {/* ─── Bento Grid Features ──────────────────────────────────────── */}
          <section id="bento" className={styles.bentoSection} aria-label="Bento Grid Features">
            <div className={styles.sectionTop}>
              <div>
                <span className={styles.mono}>01 / BENTO ARCHITECTURE</span>
                <h2 className={styles.sectionHeading}>MODULAR GLASS PRIMITIVES</h2>
              </div>
              <span className={styles.mono}>4-COLUMN · 2.5REM RADII</span>
            </div>

            <div className={styles.bentoGrid}>
              {/* 2x2 Large Card: Vertical Bar Visualization */}
              <article className={`${styles.bentoCard} ${styles.bentoLarge}`}>
                <div>
                  <span className={styles.mono}>TELEMETRY / 01</span>
                  <h3 className={styles.bentoTitle}>Real-Time Signal Density</h3>
                  <p className={styles.bentoBody}>
                    High-contrast vertical telemetry bars pair #CCFF00 peak states
                    with #10B981 emerald baselines on translucent obsidian glass.
                  </p>
                </div>

                <div className={styles.barChart} aria-label="Signal density bar chart">
                  {BAR_ITEMS.map((bar) => (
                    <div key={bar.label} className={styles.barCol}>
                      <div className={`${styles.barFill} ${bar.cls} ${bar.tone}`} />
                      <span className={styles.mono}>{bar.label}</span>
                    </div>
                  ))}
                </div>
              </article>

              {/* 1x2 Tall Card: Token Swatches */}
              <article className={`${styles.bentoCard} ${styles.bentoTall}`}>
                <div>
                  <span className={styles.mono}>TOKENS / 02</span>
                  <h3 className={styles.bentoTitle}>Color Register</h3>
                  <p className={styles.bentoBody}>
                    Strict 4-token luminance discipline.
                  </p>
                </div>

                <div className={styles.swatchStack}>
                  {TOKEN_SWATCHES.map((sw) => (
                    <div key={sw.name} className={styles.swatchRow}>
                      <div>
                        <div className={styles.mono}>{sw.name}</div>
                        <div className={styles.mono}>{sw.hex}</div>
                      </div>
                      <span className={`${styles.swatchChip} ${sw.chipCls}`} aria-hidden="true" />
                    </div>
                  ))}
                </div>
              </article>

              {/* Accent Card: Solid #ccff00 + Noise */}
              <article className={`${styles.bentoCard} ${styles.bentoAccent}`}>
                <div className={styles.bentoAccentNoise} aria-hidden="true" />
                <span className={styles.mono}>ACCENT / 03</span>
                <div>
                  <h3 className={styles.bentoTitle}>100% Lime Signal</h3>
                  <p className={styles.bentoBody}>
                    Tactile fractal noise over #CCFF00 for primary action surfaces.
                  </p>
                </div>
              </article>

              {/* Supporting Glass Card */}
              <article className={styles.bentoCard}>
                <span className={styles.mono}>OPTICS / 04</span>
                <div>
                  <h3 className={styles.bentoTitle}>16px Backdrop Blur</h3>
                  <p className={styles.bentoBody}>
                    Crisp legibility over 60px grids and 120px glow-spheres.
                  </p>
                </div>
              </article>
            </div>
          </section>

          {/* ─── Contrast Section (Methodology) ────────────────────────────── */}
          <section
            id="methodology"
            className={styles.contrastSection}
            aria-label="Design Methodology"
          >
            <div className={styles.contrastLeft}>
              <div>
                <span className={styles.mono}>02 / METHODOLOGY</span>
                <h2 className={styles.contrastHeading}>ENGINEERED FOR LEGIBILITY.</h2>
              </div>

              <div className={styles.methodList}>
                {METHOD_STEPS.map((step) => (
                  <div key={step.num} className={styles.methodItem}>
                    <div className={styles.methodNumCircle}>{step.num}</div>
                    <div>
                      <h3 className={styles.methodTitle}>{step.title}</h3>
                      <p className={styles.methodDesc}>{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.contrastRight}>
              <div className={styles.portraitCircle} aria-label="Greyscale architectural portrait">
                <svg viewBox="0 0 200 200" className={styles.portraitSvg} aria-hidden="true">
                  <circle cx="100" cy="74" r="34" fill="#d4d4d4" />
                  <path
                    d="M42 182c6-38 28-56 58-56s52 18 58 56"
                    fill="#a3a3a3"
                  />
                </svg>
              </div>

              <div className={styles.testimonialGlass}>
                <p className={styles.testimonialQuote}>
                  &ldquo;The 16px glass layer over obsidian surfaces gives our
                  operator dashboards instant hierarchy without visual fatigue.&rdquo;
                </p>
                <span className={`${styles.mono} ${styles.testimonialAuthor}`}>
                  K. VANCE — PRINCIPAL SYSTEMS LEAD
                </span>
              </div>
            </div>
          </section>
        </main>

        {/* ─── Footer ─────────────────────────────────────────────────────── */}
        <footer id="footer" className={styles.footer}>
          <div className={styles.footerWatermark} aria-hidden="true">
            SUPER
          </div>

          <div className={styles.footerCtaRow}>
            <div>
              <span className={styles.mono}>03 / READY TO DEPLOY</span>
              <h2 className={styles.footerTitle}>SHIP THE OBSIDIAN SHELL.</h2>
            </div>

            <a href="#hero" className={styles.footerLimeBtn}>
              <span className={styles.footerLimeBtnLabel}>Initialize System →</span>
            </a>
          </div>

          <div className={styles.footerBottom}>
            <div className={styles.policyLinks}>
              <a href="#hero" className={styles.policyLink}>Privacy</a>
              <a href="#bento" className={styles.policyLink}>Tokens</a>
              <a href="#methodology" className={styles.policyLink}>Spec</a>
            </div>

            <div className={styles.socialCircles} aria-label="Social links">
              <a href="#hero" className={styles.socialCircle} aria-label="GitHub">
                <span className={styles.mono}>GH</span>
              </a>
              <a href="#hero" className={styles.socialCircle} aria-label="X">
                <span className={styles.mono}>X</span>
              </a>
              <a href="#hero" className={styles.socialCircle} aria-label="Discord">
                <span className={styles.mono}>DC</span>
              </a>
            </div>

            <div className={`${styles.mono} ${styles.copyright}`}>
              © 2026 SUPER // OBSIDIAN &amp; LIME
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

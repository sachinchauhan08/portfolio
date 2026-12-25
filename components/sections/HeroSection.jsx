'use client'

import { useEffect, useRef, useState } from 'react'
import { FiArrowDown, FiArrowUpRight, FiFileText } from 'react-icons/fi'
import { gsap } from '@/lib/gsap'
import profile from '@/lib/profile'
import content from '@/data/content.json'
import SkillBrandIcon from '@/components/ui/SkillBrandIcon'
import { PlotReveal } from '@/components/plot-reveal'
import styles from '@/styles/sections/HeroSection.module.css'

const MARQUEE_TECH = [
  'React.js',
  'Next.js',
  'Angular',
  'TypeScript',
  'Node.js',
  'NestJS',
  'PostgreSQL',
  'OpenAI',
  'Google Gemini',
  'Claude',
  'AWS',
  'Microsoft Azure',
  'Docker',
  'GitHub',
]

const SPECIALTIES = [
  { title: 'Production UI', stack: 'React · Next.js · Angular' },
  { title: 'Multi-Tenant Systems', stack: 'NestJS · PostgreSQL' },
  { title: 'AI Integrations', stack: 'OpenAI · Gemini · Claude' },
]

const ROLE_PHRASES = ['Full Stack Developer', 'AI Builder']

function ClipSlideText({ text, className = '', letterClassName = '' }) {
  const words = text.split(' ')
  return (
    <span className={`${styles.clipTextRoot} ${className}`} aria-label={text}>
      {words.map((word, wordIdx) => (
        <span key={`${word}-${wordIdx}`} className={styles.clipWord} aria-hidden="true">
          {Array.from(word).map((char, charIdx) => (
            <span key={`${char}-${charIdx}`} className={styles.clipSlot}>
              <span
                data-hero-letter=""
                className={`${styles.clipLetter} ${letterClassName}`}
              >
                {char}
              </span>
            </span>
          ))}
          {wordIdx < words.length - 1 ? '\u00A0' : null}
        </span>
      ))}
    </span>
  )
}

export default function HeroSection() {
  const sectionRef = useRef(null)
  const availRef = useRef(null)
  const greetingRef = useRef(null)
  const roleRef = useRef(null)
  const taglineRef = useRef(null)
  const pillsRef = useRef(null)
  const ctaRef = useRef(null)
  const tickerRef = useRef(null)
  const [typedRole, setTypedRole] = useState(ROLE_PHRASES[0])
  const [sketchRun, setSketchRun] = useState(1)

  // Smooth writing effect: "Full Stack Developer" <-> "AI Builder" (no cursor)
  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    let phraseIdx = 0
    let charIdx = ROLE_PHRASES[0].length
    let isDeleting = false
    let timer = null

    function step() {
      const current = ROLE_PHRASES[phraseIdx]

      if (!isDeleting) {
        if (charIdx < current.length) {
          charIdx += 1
          setTypedRole(current.slice(0, charIdx))
          timer = setTimeout(step, 52)
        } else {
          isDeleting = true
          timer = setTimeout(step, 2400)
        }
      } else {
        if (charIdx > 0) {
          charIdx -= 1
          setTypedRole(current.slice(0, charIdx))
          timer = setTimeout(step, 28)
        } else {
          isDeleting = false
          phraseIdx = (phraseIdx + 1) % ROLE_PHRASES.length
          timer = setTimeout(step, 220)
        }
      }
    }

    timer = setTimeout(() => {
      isDeleting = true
      step()
    }, 2400)

    return () => {
      if (timer) clearTimeout(timer)
    }
  }, [])

  function handleViewProjects() {
    const scroller = document.querySelector('main')
    const target = document.getElementById('projects')
    if (scroller && target) {
      gsap.to(scroller, { scrollTop: target.offsetTop, duration: 1.0, ease: 'power3.inOut' })
    } else if (scroller) {
      gsap.to(scroller, { scrollTop: 4 * window.innerHeight, duration: 1.0, ease: 'power3.inOut' })
    }
  }

  function handleExploreAbout() {
    const scroller = document.querySelector('main')
    const target = document.getElementById('about')
    if (scroller && target) {
      gsap.to(scroller, { scrollTop: target.offsetTop, duration: 0.9, ease: 'power3.inOut' })
    } else if (scroller) {
      gsap.to(scroller, { scrollTop: 2 * window.innerHeight, duration: 0.9, ease: 'power3.inOut' })
    }
  }

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const greetingLetters = greetingRef.current?.querySelectorAll('[data-hero-letter]') || []
      const taglineLetters = taglineRef.current?.querySelectorAll('[data-hero-letter]') || []
      const pillsLetters = pillsRef.current?.querySelectorAll('[data-hero-letter]') || []

      const blockTargets = [
        availRef.current,
        roleRef.current,
        ctaRef.current,
        tickerRef.current,
      ].filter(Boolean)

      gsap.set(blockTargets, { opacity: 0, y: 18 })
      gsap.set([greetingLetters, taglineLetters, pillsLetters], {
        y: '-115%',
        opacity: 0,
      })

      const tl = gsap.timeline({ delay: 0.08 })
      tl.to(availRef.current, { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' })
        .to(
          greetingLetters,
          {
            y: '0%',
            opacity: 1,
            duration: 0.52,
            stagger: 0.022,
            ease: 'power3.out',
            clearProps: 'transform,willChange',
          },
          '-=0.2'
        )
        .to(roleRef.current, { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' }, '-=0.32')
        .to(
          taglineLetters,
          {
            y: '0%',
            opacity: 1,
            duration: 0.48,
            stagger: 0.012,
            ease: 'power3.out',
            clearProps: 'transform,willChange',
          },
          '-=0.38'
        )
        .to(
          pillsLetters,
          {
            y: '0%',
            opacity: 1,
            duration: 0.44,
            stagger: 0.008,
            ease: 'power3.out',
            clearProps: 'transform,willChange',
          },
          '-=0.3'
        )
        .to(ctaRef.current, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, '-=0.3')
        .to(tickerRef.current, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, '-=0.25')
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className={styles.section} id="hero">
      {/* Animated Gradient Backdrop, Corner Shapes, Glowing Particles & Floating Tech Icons */}
      <div className={styles.ambientStage} aria-hidden="true">
        <div className={styles.animatedGradientBg} />
        <div className={styles.cornerShapeTopLeft} />
        <div className={styles.cornerShapeBottomRight} />

        {/* Soft Glowing Particles */}
        <span className={`${styles.particle} ${styles.p1}`} />
        <span className={`${styles.particle} ${styles.p2}`} />
        <span className={`${styles.particle} ${styles.p3}`} />
        <span className={`${styles.particle} ${styles.p4}`} />
        <span className={`${styles.particle} ${styles.p5}`} />
        <span className={`${styles.particle} ${styles.p6}`} />

        {/* Highlighted Floating Technology Icons (Laptop & PC) */}
        <span className={`${styles.floatIcon} ${styles.fi1}`}>
          <SkillBrandIcon name="React.js" size={18} colored />
        </span>
        <span className={`${styles.floatIcon} ${styles.fi2}`}>
          <SkillBrandIcon name="Next.js" size={18} colored />
        </span>
        <span className={`${styles.floatIcon} ${styles.fi3}`}>
          <SkillBrandIcon name="TypeScript" size={18} colored />
        </span>
        <span className={`${styles.floatIcon} ${styles.fi4}`}>
          <SkillBrandIcon name="Claude" size={18} colored />
        </span>
        <span className={`${styles.floatIcon} ${styles.fi5}`}>
          <SkillBrandIcon name="AWS" size={18} colored />
        </span>
        <span className={`${styles.floatIcon} ${styles.fi6}`}>
          <SkillBrandIcon name="Docker" size={18} colored />
        </span>
      </div>

      {/* Focused Centered Editorial Stage */}
      <div className={styles.stage}>
        <PlotReveal key={`hero-sketch-${sketchRun}`} annotate={false} className={styles.heroPlotWrap}>
          {profile.available && (
            <div ref={availRef} data-plot="" className={styles.availPill}>
              <span className={styles.availDot} aria-hidden="true" />
              <span>{profile.availabilityLabel}</span>
              <span className={styles.availSep} aria-hidden="true" />
              <span className={styles.availLoc}>{profile.location.availability}</span>
            </div>
          )}

          <h1 className={styles.heroTitle}>
            <span ref={greetingRef} data-plot="" className={styles.greetingRow}>
              <ClipSlideText text={`Hi, I'm ${profile.name.full}`} />{' '}
              <span className={styles.waveEmoji}>👋</span>
            </span>
            <span ref={roleRef} data-plot="" className={styles.roleRow}>
              <span className={styles.typedBlue}>{typedRole}</span>
            </span>
          </h1>

          <p ref={taglineRef} data-plot="" className={styles.taglineStatement}>
            <ClipSlideText text="I craft" />
            <span data-plot="" data-plot-kind="image" className={styles.inlineBadge}>
              <SkillBrandIcon name="React.js" size={14} colored />
            </span>
            <ClipSlideText text="Web apps," className={styles.stmtStrong} />{' '}
            <ClipSlideText text="integrate" className={styles.stmtMuted} />
            <span data-plot="" data-plot-kind="image" className={styles.inlineBadge}>
              <SkillBrandIcon name="Claude" size={14} colored />
            </span>
            <ClipSlideText text="Modern AI" className={styles.stmtStrong} />{' '}
            <ClipSlideText text="and scale" className={styles.stmtMuted} />{' '}
            <ClipSlideText
              text="Full-Stack SaaS."
              className={styles.stmtAccent}
              letterClassName={styles.stmtAccentLetter}
            />
          </p>

          <div ref={pillsRef} data-plot-frame="" className={styles.specialtyDock}>
            {SPECIALTIES.map((item) => (
              <div key={item.title} data-plot="" className={styles.specialtyItem}>
                <ClipSlideText text={item.title} className={styles.specialtyTitle} />
                <ClipSlideText text={item.stack} className={styles.specialtyStack} />
              </div>
            ))}
          </div>

          <div ref={ctaRef} className={styles.ctaRow}>
            <button type="button" data-plot="" className={styles.primaryBtn} onClick={handleViewProjects}>
              <span>{content.hero.primaryCta}</span>
              <span className={styles.primaryBtnCircle} aria-hidden="true">
                <FiArrowUpRight size={14} />
              </span>
            </button>

            <a
              href="/assets/sachin-chauhan-resume.html"
              target="_blank"
              rel="noopener noreferrer"
              data-plot=""
              className={styles.secondaryBtn}
            >
              <FiFileText size={14} aria-hidden="true" />
              <span>{content.hero.resumeCta}</span>
            </a>
          </div>

          <button
            type="button"
            onClick={handleExploreAbout}
            className={styles.scrollCue}
            aria-label="Scroll to About section"
          >
            <span>Scroll to explore</span>
            <FiArrowDown size={13} aria-hidden="true" />
          </button>
        </PlotReveal>
      </div>

      <button
        type="button"
        onClick={() => setSketchRun((r) => r + 1)}
        className={styles.replaySketchBtn}
        aria-label="Replay pencil sketch reveal"
      >
        <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-3.5">
          <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
          <path d="M3 3v5h5" />
        </svg>
        <span>Replay</span>
      </button>

      {/* Bottom Tech Stack Marquee */}
      <div ref={tickerRef} className={styles.techStripWrap} aria-label="Core technology stack">
        <div className={styles.techStrip}>
          {[...MARQUEE_TECH, ...MARQUEE_TECH].map((tech, idx) => (
            <span key={`${tech}-${idx}`} className={styles.techChip}>
              <span className={styles.techChipIcon}>
                <SkillBrandIcon name={tech} size={15} colored />
              </span>
              <span>{tech}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

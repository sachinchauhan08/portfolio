'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { FiArrowUpRight, FiSend } from 'react-icons/fi'
import { gsap } from '@/lib/gsap'
import profile from '@/lib/profile'
import content from '@/data/content.json'
import SkillBrandIcon from '@/components/ui/SkillBrandIcon'
import styles from '@/styles/sections/HeroSection.module.css'

const SOCIAL_ICON_MAP = { GitHub: FaGithub, LinkedIn: FaLinkedinIn }
const SOCIAL_LABELS = ['GitHub', 'LinkedIn']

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

export default function HeroSection() {
  const sectionRef = useRef(null)
  const availRef = useRef(null)
  const greetingRef = useRef(null)
  const roleRef = useRef(null)
  const portraitRef = useRef(null)
  const leftCalloutRef = useRef(null)
  const rightCalloutRef = useRef(null)
  const ctaBlockRef = useRef(null)
  const tickerRef = useRef(null)

  function handleViewProjects() {
    const scroller = document.querySelector('main')
    const target = document.getElementById('projects')
    if (scroller && target) {
      gsap.to(scroller, { scrollTop: target.offsetTop, duration: 1.0, ease: 'power3.inOut' })
    } else if (scroller) {
      gsap.to(scroller, { scrollTop: 4 * window.innerHeight, duration: 1.0, ease: 'power3.inOut' })
    }
  }

  function handleConnect() {
    const scroller = document.querySelector('main')
    const target = document.getElementById('contact')
    if (scroller && target) {
      gsap.to(scroller, { scrollTop: target.offsetTop, duration: 1.1, ease: 'power3.inOut' })
    } else if (scroller) {
      gsap.to(scroller, { scrollTop: 6 * window.innerHeight, duration: 1.2, ease: 'power3.inOut' })
    }
  }

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const targets = [
      availRef.current,
      greetingRef.current,
      roleRef.current,
      portraitRef.current,
      leftCalloutRef.current,
      rightCalloutRef.current,
      ctaBlockRef.current,
      tickerRef.current,
    ].filter(Boolean)

    gsap.set(targets, { opacity: 0, y: 20 })

    const tl = gsap.timeline({ paused: true })
    tl.to(availRef.current, { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' })
      .to(greetingRef.current, { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out' }, '-=0.32')
      .to(roleRef.current, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.52')
      .to(portraitRef.current, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.45')
      .to(
        [leftCalloutRef.current, rightCalloutRef.current],
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out' },
        '-=0.4'
      )
      .to(ctaBlockRef.current, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, '-=0.35')
      .to(tickerRef.current, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, '-=0.28')

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          tl.play()
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    observer.observe(section)

    return () => {
      observer.disconnect()
      tl.kill()
    }
  }, [])

  const socials = SOCIAL_LABELS
    .map((label) => profile.socials.find((social) => social.label === label))
    .filter(Boolean)

  return (
    <section ref={sectionRef} className={styles.section} id="hero">
      {/* Concentric Orbit Rings with Continuously Revolving Icons */}
      <div className={styles.orbitStage} aria-hidden="true">
        <div className={`${styles.orbitRing} ${styles.ring1}`}>
          <span className={`${styles.orbitNode} ${styles.nodeCounter1} ${styles.posTopLeft}`}>
            <SkillBrandIcon name="Google Gemini" size={15} colored />
          </span>
          <span className={`${styles.orbitNode} ${styles.nodeCounter1} ${styles.posBottomRight}`}>
            <SkillBrandIcon name="React.js" size={15} colored />
          </span>
        </div>

        <div className={`${styles.orbitRing} ${styles.ring2}`}>
          <span className={`${styles.orbitNode} ${styles.nodeCounter2} ${styles.posTopCenter}`}>
            <SkillBrandIcon name="AWS" size={15} colored />
          </span>
          <span className={`${styles.orbitNode} ${styles.nodeCounter2} ${styles.posRightCenter}`}>
            <SkillBrandIcon name="Microsoft Azure" size={15} colored />
          </span>
          <span className={`${styles.orbitNode} ${styles.nodeCounter2} ${styles.posBottomLeft}`}>
            <SkillBrandIcon name="Next.js" size={15} colored />
          </span>
        </div>

        <div className={`${styles.orbitRing} ${styles.ring3}`}>
          <span className={`${styles.orbitNode} ${styles.nodeCounter3} ${styles.posTopRight}`}>
            <SkillBrandIcon name="GitHub" size={15} colored />
          </span>
          <span className={`${styles.orbitNode} ${styles.nodeCounter3} ${styles.posBottomRightOuter}`}>
            <SkillBrandIcon name="Docker" size={15} colored />
          </span>
          <span className={`${styles.orbitNode} ${styles.nodeCounter3} ${styles.posBottomLeftOuter}`}>
            <SkillBrandIcon name="OpenAI" size={15} colored />
          </span>
        </div>
      </div>

      {/* Main Centered Editorial Stage */}
      <div className={styles.stage}>
        {/* Top Centered Headline */}
        <header className={styles.headCenter}>
          {profile.available && (
            <div ref={availRef} className={styles.availPill}>
              <span className={styles.availDot} aria-hidden="true" />
              <span>{profile.availabilityLabel}</span>
              <span className={styles.availSep} aria-hidden="true" />
              <span className={styles.availLoc}>
                {profile.location.based} · {profile.location.availability}
              </span>
            </div>
          )}

          <h1 className={styles.heroTitle}>
            <span ref={greetingRef} className={styles.greetingRow}>
              Hi, I&apos;m {profile.name.first} <span className={styles.waveEmoji}>👋</span>
            </span>
            <span ref={roleRef} className={styles.roleRow}>
              <span className={styles.roleMuted}>{profile.roles.short}</span>{' '}
              <span className={styles.roleAmp}>&amp;</span>{' '}
              <span className={styles.roleStrong}>AI Builder</span>
            </span>
          </h1>
        </header>

        {/* Center Visual Grid: Left Callout | Portrait | Right Pitch & CTAs */}
        <div className={styles.centerArena}>
          {/* Left Floating Callout */}
          <div ref={leftCalloutRef} className={styles.leftColumn}>
            <div className={styles.calloutCard}>
              <span className={styles.calloutIcon}>
                <SkillBrandIcon name="Angular" size={15} colored />
              </span>
              <div className={styles.calloutText}>
                <span className={styles.calloutTitle}>Woyce Technologies</span>
                <span className={styles.calloutSub}>Software Engineer · 3 Yrs</span>
              </div>
              <svg
                className={styles.arrowLeft}
                viewBox="0 0 80 42"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 36 C30 38, 56 26, 74 6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M65 7 L75 5 L73 15"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className={styles.miniProofCard}>
              <div className={styles.miniIcons}>
                <SkillBrandIcon name="React.js" size={14} colored />
                <SkillBrandIcon name="Next.js" size={14} colored />
                <SkillBrandIcon name="OpenAI" size={14} colored />
              </div>
              <div className={styles.miniCopy}>
                <p className={styles.miniText}>
                  {'Built '}
                  <strong>6+ production apps</strong>
                  {' across AI, CRM, ERP & Healthcare'}
                </p>
                <div className={styles.socialLinksRow}>
                  {socials.map((social) => {
                    const Icon = SOCIAL_ICON_MAP[social.label]
                    if (!Icon) return null
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.socialChip}
                      >
                        <Icon size={12} aria-hidden="true" />
                        <span>{social.label}</span>
                      </a>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Center Portrait Medallion */}
          <div ref={portraitRef} className={styles.portraitWrap}>
            <div className={styles.portraitGlow} aria-hidden="true" />
            <div className={styles.portraitFrame}>
              <Image
                src="/assets/myselfimage.jpeg"
                alt={profile.name.full}
                fill
                priority
                quality={95}
                sizes="(max-width: 767px) 220px, 320px"
                className={styles.portraitImg}
              />
              <div className={styles.portraitFade} aria-hidden="true" />
            </div>
          </div>

          {/* Right Callout + Pitch & CTAs */}
          <div ref={ctaBlockRef} className={styles.rightColumn}>
            <div ref={rightCalloutRef} className={styles.calloutRight}>
              <svg
                className={styles.arrowRight}
                viewBox="0 0 80 42"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M76 8 C50 6, 26 18, 6 34"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M15 35 L5 35 L8 25"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className={styles.calloutIconBlue}>
                <SkillBrandIcon name="Google Gemini" size={15} colored />
              </span>
              <div className={styles.calloutText}>
                <span className={styles.calloutTitle}>AI &amp; Full Stack</span>
                <span className={styles.calloutSub}>React · Next.js · NestJS</span>
              </div>
            </div>

            <div className={styles.pitchCard}>
              <p className={styles.pitchText}>
                {profile.tagline}
              </p>
              <div className={styles.ctaRow}>
                <button type="button" className={styles.primaryBtn} onClick={handleConnect}>
                  <FiSend size={13} aria-hidden="true" />
                  <span>{content.hero.secondaryCta}</span>
                </button>
                <button
                  type="button"
                  className={styles.circleArrowBtn}
                  onClick={handleViewProjects}
                  aria-label={content.hero.primaryCta}
                  title={content.hero.primaryCta}
                >
                  <FiArrowUpRight size={16} aria-hidden="true" />
                </button>
                <a
                  href="/assets/sachin-chauhan-resume.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.resumeLink}
                >
                  {content.hero.resumeCta}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Tech Stack Strip */}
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

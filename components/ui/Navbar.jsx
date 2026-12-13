'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { gsap } from '@/lib/gsap'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { FiArrowRight, FiArrowUpRight, FiMail, FiX } from 'react-icons/fi'
import ThemeToggle from '@/components/ui/ThemeToggle'
import profile from '@/lib/profile'
import styles from '@/styles/ui/Navbar.module.css'

const NAV_ITEMS = [
  { label: 'Home', targetId: 'hero', idx: 1 },
  { label: 'About', targetId: 'about', idx: 2 },
  { label: 'Skills', targetId: 'skills', idx: 3 },
  { label: 'Projects', targetId: 'projects', idx: 4 },
  { label: 'Experience', targetId: 'experience', idx: 5 },
  { label: 'Contact', targetId: 'contact', idx: 6 },
]

const SECTION_LABELS = ['Intro', ...NAV_ITEMS.map((item) => item.label)]
const PILL_LABELS = [profile.name.full, profile.roles.short, 'AI Builder']
const SOCIAL_ICONS = { GitHub: FaGithub, LinkedIn: FaLinkedinIn }

function getIST() {
  return new Date()
    .toLocaleTimeString('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    })
    .toUpperCase()
}

function prefersReducedMotion() {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function Navbar() {
  const [time, setTime] = useState('')
  const [activeSection, setActiveSection] = useState('Intro')
  const [menuOpen, setMenuOpen] = useState(false)
  const [labelIdx, setLabelIdx] = useState(0)

  const headerRef = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const id = setInterval(() => {
      setLabelIdx((prev) => (prev + 1) % PILL_LABELS.length)
    }, 2600)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const t = setTimeout(() => setTime(getIST()), 0)
    const id = setInterval(() => setTime(getIST()), 60_000)
    return () => {
      clearTimeout(t)
      clearInterval(id)
    }
  }, [])

  // Track active section from main scroller
  useEffect(() => {
    const scroller = document.querySelector('main')
    if (!scroller) return

    const sections = Array.from(scroller.querySelectorAll(':scope > div > section'))
    const offsets = []

    function measure() {
      const base = scroller.getBoundingClientRect().top
      offsets.length = 0
      sections.forEach((s) =>
        offsets.push(s.getBoundingClientRect().top - base + scroller.scrollTop)
      )
    }

    function sync() {
      const y = scroller.scrollTop
      let nearest = 0
      let best = Infinity
      offsets.forEach((off, i) => {
        const d = Math.abs(y - off)
        if (d < best) {
          best = d
          nearest = i
        }
      })
      setActiveSection(SECTION_LABELS[nearest] ?? 'Intro')
    }

    measure()

    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        sync()
        ticking = false
      })
    }

    let resizeTimer = null
    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        measure()
        sync()
      }, 120)
    }

    let ro = null
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => {
        measure()
        sync()
      })
      sections.forEach((s) => ro.observe(s))
    }

    scroller.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    sync()

    return () => {
      scroller.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      ro?.disconnect()
      clearTimeout(resizeTimer)
    }
  }, [])

  // Entrance animation
  useEffect(() => {
    if (!headerRef.current || prefersReducedMotion()) return
    const tween = gsap.fromTo(
      headerRef.current,
      { y: -22, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.65,
        ease: 'power3.out',
        delay: 0.12,
        onComplete: () => gsap.set(headerRef.current, { clearProps: 'transform,opacity' }),
      }
    )
    return () => tween.kill()
  }, [])

  // Close drawer on Escape
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  function navigateTo(idx) {
    setMenuOpen(false)
    window.dispatchEvent(new CustomEvent('portfolio-navigate', { detail: { idx } }))
  }

  return (
    <>
      {/* Backdrop when Bento menu is open */}
      {menuOpen && (
        <div
          className={styles.backdrop}
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Compact Centered Pill Navbar */}
      <header ref={headerRef} className={styles.header}>
        <button
          type="button"
          className={styles.brandTrigger}
          onClick={() => navigateTo(1)}
          aria-label="Go to top"
        >
          <span className={styles.avatarWrap}>
            <Image
              src="/assets/myselfimage.jpeg"
              alt={profile.name.full}
              fill
              sizes="30px"
              className={styles.avatarImg}
            />
          </span>
          <span key={labelIdx} className={styles.brandRole}>
            {PILL_LABELS[labelIdx]}
          </span>
        </button>

        <div className={styles.pillActions}>
          <button
            type="button"
            className={styles.ctaPill}
            onClick={() => navigateTo(6)}
          >
            Let&apos;s Connect
          </button>

          <ThemeToggle />

          <button
            type="button"
            className={styles.menuBtn}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <FiX size={15} aria-hidden="true" />
            ) : (
              <span className={styles.twoLines} aria-hidden="true">
                <span />
                <span />
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Expandable Bento Navigation Drawer */}
      <div
        className={`${styles.bentoDrawer} ${menuOpen ? styles.bentoDrawerOpen : ''}`}
        role="dialog"
        aria-label="Portfolio navigation menu"
        aria-hidden={!menuOpen}
      >
        {/* Drawer Header */}
        <div className={styles.drawerHead}>
          <div className={styles.drawerIdentity}>
            <span className={styles.drawerAvatar}>
              <Image
                src="/assets/myselfimage.jpeg"
                alt={profile.name.full}
                fill
                sizes="34px"
                className={styles.avatarImg}
              />
            </span>
            <div className={styles.drawerIdentityText}>
              <span className={styles.drawerName}>{profile.name.full}</span>
              <span className={styles.drawerRole}>{profile.roles.short}</span>
            </div>
          </div>

          <button
            type="button"
            className={styles.drawerCloseBtn}
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
          >
            <FiX size={15} aria-hidden="true" />
          </button>
        </div>

        {/* 2x3 Navigation Bento Grid */}
        <nav className={styles.bentoGrid} aria-label="Main sections">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.label
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => navigateTo(item.idx)}
                className={`${styles.bentoItem} ${isActive ? styles.bentoItemActive : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                <span className={styles.bentoItemLabel}>{item.label}</span>
                <FiArrowRight size={14} className={styles.bentoArrow} aria-hidden="true" />
              </button>
            )
          })}
        </nav>

        {/* Availability + Quick Links Strip */}
        <div className={styles.featureStrip}>
          <div className={styles.availWrap}>
            <span className={styles.availDot} aria-hidden="true" />
            <span>{profile.availabilityLabel}</span>
          </div>

          <div className={styles.quickLinks}>
            <Link
              href="/blog"
              onClick={() => setMenuOpen(false)}
              className={styles.quickBadgeTeal}
            >
              Articles
            </Link>
            <a
              href="/assets/sachin-chauhan-resume.html"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className={styles.quickBadgeOutline}
            >
              <span>Resume</span>
              <FiArrowUpRight size={12} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Drawer Footer */}
        <div className={styles.drawerFoot}>
          <div className={styles.socialRow}>
            {profile.socials.map((s) => {
              const Icon = SOCIAL_ICONS[s.label]
              if (!Icon) return null
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialIconBtn}
                  aria-label={s.label}
                  title={s.label}
                >
                  <Icon size={15} aria-hidden="true" />
                </a>
              )
            })}
            <a
              href={`mailto:${profile.email}`}
              className={styles.socialIconBtn}
              aria-label="Email Sachin"
              title={profile.email}
            >
              <FiMail size={15} aria-hidden="true" />
            </a>
            {time && (
              <span className={styles.clockText}>
                {profile.location.based} · {time}
              </span>
            )}
          </div>

          <button
            type="button"
            className={styles.drawerCtaBtn}
            onClick={() => navigateTo(6)}
          >
            <span>Let&apos;s Connect</span>
            <span className={styles.drawerCtaCircle} aria-hidden="true">
              <FiArrowRight size={13} />
            </span>
          </button>
        </div>
      </div>
    </>
  )
}

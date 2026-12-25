'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { gsap } from '@/lib/gsap'
import {
  FiArrowRight,
  FiArrowUp,
  FiCheck,
  FiCopy,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiPhone,
} from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import profile from '@/lib/profile'
import SkillBrandIcon from '@/components/ui/SkillBrandIcon'
import ClipSlideText from '@/components/ui/ClipSlideText'
import styles from '@/styles/sections/ContactSection.module.css'

const PAGE_NAV = [
  { label: 'Home', idx: 1 },
  { label: 'About', idx: 2 },
  { label: 'Skills', idx: 3 },
  { label: 'Projects', idx: 4 },
  { label: 'Experience', idx: 5 },
]

const FEATURED_WORK = [
  { title: 'GoldDesk', meta: 'Enterprise ERP · Next.js', icon: 'Next.js' },
  { title: 'AI Voice Center', meta: 'AI Voice · Python & FastAPI', icon: 'OpenAI' },
  { title: 'QuickHub AI', meta: 'CRM SaaS · React & NestJS', icon: 'React.js' },
]

export default function ContactSection() {
  const sectionRef = useRef(null)
  const topRef = useRef(null)
  const dirRef = useRef(null)
  const brandRef = useRef(null)
  const copyTimer = useRef(null)
  const [copied, setCopied] = useState(false)
  const [showLastName, setShowLastName] = useState(false)

  const whatsappNumber = profile.phone.replace(/\D/g, '')
  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      `Hi ${profile.name.first}, I visited your portfolio and would like to connect.`
    )}`
    : ''

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(profile.email)
    } catch {
      const el = document.createElement('textarea')
      el.value = profile.email
      el.setAttribute('readonly', '')
      el.className = styles.srCopyHelper
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
    }
    setCopied(true)
    clearTimeout(copyTimer.current)
    copyTimer.current = setTimeout(() => setCopied(false), 2200)
  }

  useEffect(() => () => clearTimeout(copyTimer.current), [])

  // Cross-slide "sachin" <-> "chauhan" every 3 seconds
  useEffect(() => {
    const id = setInterval(() => {
      setShowLastName((prev) => !prev)
    }, 3000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const scroller = document.querySelector('main')
    if (!scroller) return

    const items = [topRef.current, dirRef.current, brandRef.current].filter(Boolean)
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let isActive = false

    function reset() {
      const letters = section.querySelectorAll('[data-clip-letter]')
      gsap.killTweensOf(items)
      gsap.killTweensOf(letters)
      gsap.set(items, { opacity: 0, y: 24 })
      if (letters.length) {
        gsap.set(letters, { y: '-115%', opacity: 0 })
      }
    }

    function play() {
      reset()
      setShowLastName(false)
      const letters = section.querySelectorAll('[data-clip-letter]')
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
      })
      if (letters.length) {
        gsap.to(letters, {
          y: '0%',
          opacity: 1,
          duration: 0.5,
          stagger: 0.015,
          delay: 0.14,
          ease: 'power3.out',
          clearProps: 'transform,willChange',
        })
      }
    }

    if (reduce) {
      gsap.set(items, { opacity: 1, y: 0 })
      isActive = true
    } else {
      reset()
    }

    function onScroll() {
      const scrollY = scroller.scrollTop
      const top = section.offsetTop
      const height = section.offsetHeight
      const inRange =
        scrollY + window.innerHeight * 0.75 >= top &&
        scrollY <= top + height - window.innerHeight * 0.1

      if (inRange && !isActive) {
        isActive = true
        play()
      } else if (!inRange && isActive && !reduce) {
        isActive = false
        reset()
      }
    }

    scroller.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => scroller.removeEventListener('scroll', onScroll)
  }, [])

  function navigateTo(idx) {
    window.dispatchEvent(new CustomEvent('portfolio-navigate', { detail: { idx } }))
  }

  const githubUrl = profile.socials.find((s) => s.label === 'GitHub')?.href
  const linkedinUrl = profile.socials.find((s) => s.label === 'LinkedIn')?.href

  return (
    <section ref={sectionRef} className={styles.section} id="contact">
      <div className={styles.container}>
        {/* ── Top Editorial CTA Row ──────────────────────────────────── */}
        <header ref={topRef} className={styles.topRow}>
          <div className={styles.headlineBlock}>
            <h2 className={styles.headline}>
              <ClipSlideText text="Have a project in mind?" />
              <ClipSlideText text="Let's talk." className={styles.headlineMuted} />
            </h2>
          </div>

          <div className={styles.ctaBar}>
            <a
              href={whatsappHref || `tel:${profile.phone}`}
              target={whatsappHref ? '_blank' : undefined}
              rel={whatsappHref ? 'noopener noreferrer' : undefined}
              className={styles.primaryCallBtn}
            >
              <span>Book a call</span>
              <span className={styles.callArrowCircle} aria-hidden="true">
                <FiArrowRight size={13} />
              </span>
            </a>

            <a href={`mailto:${profile.email}`} className={styles.outlineBtn}>
              Send a message
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className={styles.copyEmailPill}
              aria-label={`Copy email ${profile.email}`}
            >
              <span className={styles.emailText}>{profile.email}</span>
              <span className={styles.copyTag}>
                {copied ? (
                  <>
                    <FiCheck size={12} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <FiCopy size={12} aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </span>
            </button>
          </div>
        </header>

        <div className={styles.divider} />

        {/* ── 4-Column Editorial Directory ───────────────────────────── */}
        <div ref={dirRef} className={styles.directoryGrid}>
          {/* Column 1: Identity & Direct Connect */}
          <div className={styles.colIdentity}>
            <div className={styles.profileMini}>
              <span className={styles.miniAvatar}>
                <Image
                  src="/assets/myselfimage.jpeg"
                  alt={profile.name.full}
                  fill
                  sizes="38px"
                  className={styles.miniAvatarImg}
                />
              </span>
              <div>
                <p className={styles.miniName}>{profile.name.full}</p>
                <p className={styles.miniRole}>{profile.roles.short} · AI Builder</p>
              </div>
            </div>

            <div className={styles.connectBox}>
              <p className={styles.connectTitle}>{profile.availabilityLabel}</p>
              <p className={styles.connectSub}>
                Open to Full Stack, React/Next.js &amp; AI product roles ({profile.location.availability}).
              </p>

              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.whatsappPill}
                >
                  <FaWhatsapp size={14} aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              )}
            </div>
          </div>

          {/* Column 2: Pages */}
          <div className={styles.colList}>
            <span className={styles.colHeading}>Pages</span>
            <ul className={styles.linkList}>
              {PAGE_NAV.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => navigateTo(item.idx)}
                    className={styles.dirBtn}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <Link href="/blog" className={styles.dirLink}>
                  Articles
                </Link>
              </li>
              <li>
                <a
                  href="/assets/sachin-chauhan-resume.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.dirLink}
                >
                  Resume
                </a>
              </li>
              <li>
                <Link href="/privacy-policy" className={styles.dirLink}>
                  Privacy
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Featured Projects */}
          <div className={styles.colList}>
            <span className={styles.colHeading}>Featured Work</span>
            <div className={styles.workList}>
              {FEATURED_WORK.map((work) => (
                <button
                  key={work.title}
                  type="button"
                  onClick={() => navigateTo(4)}
                  className={styles.workItem}
                >
                  <span className={styles.workIcon}>
                    <SkillBrandIcon name={work.icon} size={15} colored />
                  </span>
                  <span className={styles.workText}>
                    <span className={styles.workTitle}>{work.title}</span>
                    <span className={styles.workMeta}>{work.meta}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Column 4: Elsewhere */}
          <div className={styles.colList}>
            <span className={styles.colHeading}>Elsewhere</span>
            <div className={styles.elsewhereGrid}>
              {linkedinUrl && (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.squareTile}
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <FiLinkedin size={16} aria-hidden="true" />
                </a>
              )}
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.squareTile}
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <FiGithub size={16} aria-hidden="true" />
                </a>
              )}
              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.squareTile}
                  aria-label="WhatsApp"
                  title="WhatsApp"
                >
                  <FaWhatsapp size={16} aria-hidden="true" />
                </a>
              )}
              <a
                href={`mailto:${profile.email}`}
                className={styles.squareTile}
                aria-label="Email"
                title={profile.email}
              >
                <FiMail size={16} aria-hidden="true" />
              </a>
              {profile.phone && (
                <a
                  href={`tel:${profile.phone}`}
                  className={styles.squareTile}
                  aria-label="Phone"
                  title={profile.phone}
                >
                  <FiPhone size={16} aria-hidden="true" />
                </a>
              )}
            </div>
            <p className={styles.locationFoot}>
              {profile.location.based} · {profile.location.availability}
            </p>
          </div>
        </div>
      </div>

      {/* ── Oversized Gradient Wordmark Footer ─────────────────────── */}
      <footer ref={brandRef} className={styles.brandFooter}>
        <div className={styles.wordmarkWrap} aria-hidden="true">
          <span
            className={`${styles.wordmarkLine} ${
              !showLastName ? styles.wordmarkActive : styles.wordmarkExit
            }`}
          >
            {profile.name.first.toLowerCase()}
          </span>
          <span
            className={`${styles.wordmarkLine} ${
              showLastName ? styles.wordmarkActive : styles.wordmarkEnter
            }`}
          >
            {profile.name.last.toLowerCase()}
          </span>
        </div>

        <div className={styles.legalBar}>
          <span>© 2026 {profile.name.full}</span>
          <button
            type="button"
            onClick={() => navigateTo(1)}
            className={styles.backToTop}
          >
            <span>Back to top</span>
            <FiArrowUp size={12} aria-hidden="true" />
          </button>
        </div>
      </footer>
    </section>
  )
}

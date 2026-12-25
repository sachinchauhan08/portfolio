'use client'

import { useEffect, useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { FiMapPin, FiBriefcase } from 'react-icons/fi'
import profile from '@/lib/profile'
import AnimatedHeading3 from '@/components/ui/AnimatedHeading3'
import ClipSlideText from '@/components/ui/ClipSlideText'
import styles from '@/styles/sections/WorkExperienceSection.module.css'

const EXPS = profile.experience

export default function WorkExperienceSection() {
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const rowRefs = useRef([])
  const tlRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const scroller = document.querySelector('main')
    if (!scroller) return

    let isActive = false
    const isMobileOrTablet = typeof window !== 'undefined' && window.innerWidth <= 1024

    function resetAnim() {
      const letters = section.querySelectorAll('[data-clip-letter]')
      tlRef.current?.kill()
      gsap.killTweensOf(letters)
      gsap.set(headerRef.current, { opacity: 0, y: 24 })
      rowRefs.current.forEach(el => el && gsap.set(el, { opacity: 0, y: 26 }))
      if (letters.length) {
        gsap.set(letters, { y: '-115%', opacity: 0 })
      }
    }

    function playAnim() {
      resetAnim()
      const letters = section.querySelectorAll('[data-clip-letter]')
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const tl = gsap.timeline()
      tlRef.current = tl

      tl.to(headerRef.current, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 0)

      if (letters.length) {
        if (reduced) {
          gsap.set(letters, { y: '0%', opacity: 1 })
        } else {
          tl.to(letters, {
            y: '0%',
            opacity: 1,
            duration: 0.5,
            stagger: 0.015,
            ease: 'power3.out',
            clearProps: 'transform,willChange',
          }, 0.14)
        }
      }

      EXPS.forEach((_, i) => {
        tl.to(rowRefs.current[i], {
          opacity: 1,
          y: 0,
          duration: 0.55,
          ease: 'power3.out',
        }, 0.24 + i * 0.16)
      })
    }

    if (isMobileOrTablet) {
      playAnim()
      isActive = true
    } else {
      resetAnim()
    }

    function onScroll() {
      const scrollY = scroller.scrollTop
      const top = section.offsetTop
      const height = section.offsetHeight
      const inRange =
        scrollY + window.innerHeight * 0.85 >= top &&
        scrollY <= top + height - window.innerHeight * 0.15

      if (inRange && !isActive) {
        isActive = true
        playAnim()
      } else if (!inRange && isActive && !isMobileOrTablet) {
        isActive = false
        resetAnim()
      }
    }

    scroller.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      scroller.removeEventListener('scroll', onScroll)
      tlRef.current?.kill()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      id="experience"
    >
      <div className={styles.bgGlow} aria-hidden />
      <div className={styles.gridLines} aria-hidden />

      <div className={styles.container}>

        {/* Header */}
        <header ref={headerRef} className={styles.header}>
          <div className={styles.eyebrowWrap}>
            <span className={styles.eyebrowLine} />
            <ClipSlideText text="Career Timeline" className={styles.eyebrow} />
          </div>
          <div className={styles.titleRow}>
            <h2 className={styles.title}>
              <ClipSlideText text="Work" />{' '}
              <ClipSlideText
                text="Experience"
                className={styles.titleAccent}
                letterClassName={styles.titleAccentLetter}
              />
            </h2>
            <span className={styles.countBadge}>
              {String(EXPS.length).padStart(2, '0')} {EXPS.length === 1 ? 'Role' : 'Roles'}
            </span>
          </div>
          <p className={styles.subtitle}>
            A snapshot of the teams, products, and technologies behind my professional journey.
          </p>
        </header>

        {/* Timeline */}
        <div className={styles.timeline}>
          <ol className={styles.entries}>
            {EXPS.map((exp, i) => {
              const isCurrent = exp.periodEnd?.toLowerCase() === 'present'
              return (
                <li
                  key={exp.id}
                  ref={el => { rowRefs.current[i] = el }}
                  className={styles.card}
                >
                  <span className={styles.cardGlow} aria-hidden />

                  <div className={styles.cardTop}>
                    <div className={styles.indexCol}>
                      <span className={styles.indexBadge}>{String(i + 1).padStart(2, '0')}</span>
                      <span className={styles.cardLabel}>Professional experience</span>
                    </div>

                    <div className={styles.metaCol}>
                      <span className={styles.period}>
                        {exp.period}{exp.periodEnd ? ` — ${exp.periodEnd}` : ''}
                      </span>
                      {exp.type && <span className={styles.typeTag}>{exp.type}</span>}
                      {isCurrent && <span className={styles.currentTag}>Current</span>}
                      {exp.location && (
                        <span className={styles.location}>
                          <FiMapPin size={11} className={styles.metaIcon} />
                          {exp.location}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className={styles.contentCol}>
                    <div className={styles.headRow}>
                      <div className={styles.companyBlock}>
                        <AnimatedHeading3 className={styles.company} triggerOnScroll={false}>
                          {exp.company}
                        </AnimatedHeading3>
                        <span className={styles.role}>
                          <FiBriefcase size={13} className={styles.metaIcon} />
                          {exp.role}
                        </span>
                      </div>
                    </div>
                    <p className={styles.desc}>{exp.desc}</p>
                    {exp.bullets?.length > 0 && (
                      <ul className={styles.bullets}>
                        {exp.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                    <div className={styles.stack}>
                      {exp.tech.map(t => (
                        <span key={t} className={styles.tag}>{t}</span>
                      ))}
                    </div>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>

      </div>
    </section>
  )
}

'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/autoplay'
import { FaGithub } from 'react-icons/fa'
import {
  FiArrowUpRight,
  FiChevronLeft,
  FiChevronRight,
  FiExternalLink,
  FiMaximize2,
} from 'react-icons/fi'
import { gsap } from '@/lib/gsap'
import profile from '@/lib/profile'
import ProjectModal from '@/components/projects/ProjectModal'
import AnimatedHeading3 from '@/components/ui/AnimatedHeading3'
import ClipSlideText from '@/components/ui/ClipSlideText'
import styles from '@/styles/sections/ProjectsSection.module.css'

const PROJECTS = profile.projects

export default function ProjectsSection() {
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const cardsRef = useRef([])
  const swiperRef = useRef(null)
  const [ready, setReady] = useState(false)
  const [activeProject, setActiveProject] = useState(null)

  const resetAnim = useCallback(() => {
    const letters = sectionRef.current?.querySelectorAll('[data-clip-letter]') || []
    gsap.killTweensOf(headerRef.current)
    gsap.killTweensOf(letters)
    cardsRef.current.forEach((el) => el && gsap.killTweensOf(el))
    gsap.set(headerRef.current, { opacity: 0, y: 26 })
    if (letters.length) {
      gsap.set(letters, { y: '-115%', opacity: 0 })
    }
    cardsRef.current.forEach((el) => el && gsap.set(el, { opacity: 0, y: 24, scale: 0.98 }))
  }, [])

  const playAnim = useCallback(() => {
    resetAnim()
    const letters = sectionRef.current?.querySelectorAll('[data-clip-letter]') || []
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    gsap.to(headerRef.current, { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' })
    if (letters.length) {
      if (reduced) {
        gsap.set(letters, { y: '0%', opacity: 1 })
      } else {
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
    cardsRef.current.forEach((el, idx) => {
      if (el) {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.55,
          ease: 'power2.out',
          delay: 0.16 + idx * 0.08,
        })
      }
    })
  }, [resetAnim])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const scroller = document.querySelector('main')
    if (!scroller) return

    let isActive = false
    const isMobileOrTablet = typeof window !== 'undefined' && window.innerWidth <= 1024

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
    return () => scroller.removeEventListener('scroll', onScroll)
  }, [ready, playAnim, resetAnim])

  // Mount Swiper after hydration so refs align cleanly
  useEffect(() => {
    const isMobileOrTablet = typeof window !== 'undefined' && window.innerWidth <= 1024
    if (isMobileOrTablet) {
      playAnim()
    } else {
      resetAnim()
    }
    const rafId = requestAnimationFrame(() => setReady(true))
    return () => cancelAnimationFrame(rafId)
  }, [playAnim, resetAnim])

  return (
    <section ref={sectionRef} className={styles.section} id="projects">
      <div className={styles.bgGlow} aria-hidden />
      <div className={styles.gridLines} aria-hidden />

      <div className={styles.container}>
        {/* Section Header */}
        <div ref={headerRef} className={styles.header}>
          <div className={styles.eyebrowWrap}>
            <span className={styles.eyebrowLine} />
            <ClipSlideText text="Featured Work" className={styles.eyebrow} />
          </div>

          <div className={styles.titleRow}>
            <div className={styles.titleCopy}>
              <h2 className={styles.title}>
                <ClipSlideText text="Projects &" />{' '}
                <ClipSlideText
                  text="Case Studies"
                  className={styles.titleAccent}
                  letterClassName={styles.titleAccentLetter}
                />
              </h2>
              <p className={styles.subtitle}>
                Production applications spanning AI platforms, CRM systems, multi-tenant SaaS,
                and healthcare management — built end to end with modern full-stack tooling.
              </p>
            </div>

            <div className={styles.headerActions}>
              <span className={styles.countBadge}>{PROJECTS.length} Projects Shipped</span>
              <div className={styles.navControls} aria-label="Carousel navigation">
                <button
                  type="button"
                  onClick={() => swiperRef.current?.slidePrev()}
                  className={styles.navBtn}
                  aria-label="Previous project"
                >
                  <FiChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => swiperRef.current?.slideNext()}
                  className={styles.navBtn}
                  aria-label="Next project"
                >
                  <FiChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Projects Carousel */}
        <div className={styles.carouselWrap}>
          {ready && (
            <Swiper
              onSwiper={(swiper) => {
                swiperRef.current = swiper
              }}
              modules={[Pagination, Autoplay]}
              slidesPerView={1}
              spaceBetween={18}
              loop
              grabCursor
              pagination={{ clickable: true }}
              autoplay={{
                delay: 3200,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              breakpoints={{
                768: { slidesPerView: 2, spaceBetween: 20 },
                1180: { slidesPerView: 3, spaceBetween: 22 },
                1440: { slidesPerView: 4, spaceBetween: 22 },
              }}
              className={styles.swiper}
            >
              {PROJECTS.map((proj, idx) => {
                const visibleTech = proj.tech.slice(0, 3)
                const extraTechCount = proj.tech.length - visibleTech.length

                return (
                  <SwiperSlide key={proj.id}>
                    <article
                      ref={(el) => {
                        cardsRef.current[idx] = el
                      }}
                      className={styles.card}
                    >
                      {/* Media */}
                      <div
                        className={styles.media}
                        onClick={() => setActiveProject(proj)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault()
                            setActiveProject(proj)
                          }
                        }}
                        aria-label={`Open ${proj.title} showcase`}
                      >
                        <Image
                          src={proj.image}
                          alt={proj.title}
                          fill
                          quality={95}
                          sizes="(max-width: 767px) 100vw, (max-width: 1179px) 50vw, 25vw"
                          className={styles.mediaImg}
                        />
                        <div className={styles.mediaOverlay} aria-hidden />
                        <span className={styles.typeTag}>{proj.type}</span>
                        <span className={styles.expandHint} aria-hidden>
                          <FiMaximize2 size={13} />
                        </span>
                      </div>

                      {/* Body */}
                      <div className={styles.body}>
                        <div className={styles.cardHead}>
                          <AnimatedHeading3 className={styles.cardTitle} triggerOnScroll={false}>
                            {proj.title}
                          </AnimatedHeading3>
                          <p className={styles.cardSubtitle}>{proj.subtitle}</p>
                        </div>

                        <p className={styles.desc}>{proj.desc}</p>

                        <div className={styles.stack}>
                          {visibleTech.map((t) => (
                            <span key={t} className={styles.tag}>
                              {t}
                            </span>
                          ))}
                          {extraTechCount > 0 && (
                            <span className={styles.tagMore}>+{extraTechCount}</span>
                          )}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className={styles.cardFooter}>
                        <button
                          type="button"
                          className={styles.showcaseBtn}
                          onClick={() => setActiveProject(proj)}
                        >
                          <span>View Showcase</span>
                          <FiArrowUpRight size={14} />
                        </button>

                        {proj.link && (
                          <a
                            href={proj.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.iconActionBtn}
                            aria-label={`${proj.title} live preview`}
                            title="Live preview"
                          >
                            <FiExternalLink size={14} />
                          </a>
                        )}

                        {proj.github && (
                          <a
                            href={proj.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.iconActionBtn}
                            aria-label={`${proj.title} source code`}
                            title="GitHub"
                          >
                            <FaGithub size={15} />
                          </a>
                        )}
                      </div>
                    </article>
                  </SwiperSlide>
                )
              })}
            </Swiper>
          )}
        </div>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  )
}

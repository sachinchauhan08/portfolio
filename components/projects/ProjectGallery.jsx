'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { FiChevronLeft, FiChevronRight, FiMaximize2, FiX } from 'react-icons/fi'
import styles from '@/styles/ProjectDetail.module.css'

export default function ProjectGallery({ title, images = [] }) {
  const [activeIdx, setActiveIdx] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  const total = images.length
  const current = images[activeIdx] ?? images[0]

  const goPrev = () => setActiveIdx((idx) => (idx - 1 + total) % total)
  const goNext = () => setActiveIdx((idx) => (idx + 1) % total)

  useEffect(() => {
    if (total <= 1 || lightboxOpen || isPaused) return
    const timer = setInterval(() => {
      setActiveIdx((idx) => (idx + 1) % total)
    }, 3500)
    return () => clearInterval(timer)
  }, [total, lightboxOpen, isPaused])

  useEffect(() => {
    if (!lightboxOpen && total <= 1) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false)
      if (total > 1 && e.key === 'ArrowLeft') setActiveIdx((idx) => (idx - 1 + total) % total)
      if (total > 1 && e.key === 'ArrowRight') setActiveIdx((idx) => (idx + 1) % total)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxOpen, total])

  if (!current) return null

  return (
    <>
      <div
        className={styles.windowFrame}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* macOS Top Window Bar */}
        <div className={styles.windowBar}>
          <div className={styles.trafficLights} aria-hidden="true">
            <span className={`${styles.dot} ${styles.dotRed}`} />
            <span className={`${styles.dot} ${styles.dotYellow}`} />
            <span className={`${styles.dot} ${styles.dotGreen}`} />
          </div>
          <span className={styles.windowTitle}>{title}</span>
        </div>

        {/* Main Viewport */}
        <div className={styles.viewport}>
          <Image
            src={current.src}
            alt={current.caption || title}
            fill
            priority
            quality={95}
            sizes="(max-width: 1200px) 100vw, 1200px"
            className={styles.slideImage}
          />

          {current.caption && (
            <span className={styles.captionBadge}>{current.caption}</span>
          )}

          <div className={styles.topRightActions}>
            <span className={styles.counterBadge}>
              {String(activeIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <button
              type="button"
              className={styles.expandBtn}
              onClick={() => setLightboxOpen(true)}
              aria-label="Open fullscreen preview"
              title="Fullscreen"
            >
              <FiMaximize2 size={14} />
            </button>
          </div>

          {total > 1 && (
            <>
              <button
                type="button"
                className={`${styles.navArrow} ${styles.navPrev}`}
                onClick={goPrev}
                aria-label="Previous screenshot"
              >
                <FiChevronLeft size={20} />
              </button>
              <button
                type="button"
                className={`${styles.navArrow} ${styles.navNext}`}
                onClick={goNext}
                aria-label="Next screenshot"
              >
                <FiChevronRight size={20} />
              </button>
            </>
          )}
        </div>

        {/* Bottom Thumbnail Strip */}
        <div className={styles.thumbBar} role="tablist" aria-label="Project screenshots">
          {images.map((item, idx) => {
            const isActive = idx === activeIdx
            return (
              <button
                key={`${item.src}-${idx}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={item.caption || `Screenshot ${idx + 1}`}
                className={`${styles.thumbBtn} ${isActive ? styles.thumbBtnActive : ''}`}
                onClick={() => setActiveIdx(idx)}
              >
                <Image
                  src={item.src}
                  alt={item.caption || `${title} thumbnail ${idx + 1}`}
                  fill
                  sizes="90px"
                  className={styles.thumbImg}
                />
              </button>
            )
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div
          className={styles.lightboxOverlay}
          role="dialog"
          aria-modal="true"
          aria-label={`${title} fullscreen screenshot`}
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            className={styles.lightboxClose}
            onClick={() => setLightboxOpen(false)}
            aria-label="Close fullscreen preview"
          >
            <FiX size={20} />
          </button>
          <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
            <Image
              src={current.src}
              alt={current.caption || title}
              fill
              quality={100}
              sizes="100vw"
              className={styles.slideImage}
            />
          </div>
        </div>
      )}
    </>
  )
}

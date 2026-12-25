'use client'

import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { FiCheckCircle, FiExternalLink, FiX } from 'react-icons/fi'
import { FaGithub } from 'react-icons/fa'
import ProjectGallery from '@/components/projects/ProjectGallery'
import AnimatedHeading3 from '@/components/ui/AnimatedHeading3'
import styles from '@/styles/ProjectModal.module.css'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [project, onClose])

  if (!project || typeof document === 'undefined') return null

  const gallery =
    Array.isArray(project.gallery) && project.gallery.length > 0
      ? project.gallery
      : [{ src: project.image, caption: project.subtitle }]

  return createPortal(
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className={styles.dialog}
        onClick={(e) => e.stopPropagation()}
        onWheel={(e) => e.stopPropagation()}
      >
        <div className={styles.topBar}>
          <div className={styles.topLeft}>
            <AnimatedHeading3 id="project-modal-title" className={styles.topTitle} triggerOnScroll={false}>
              {project.title}
            </AnimatedHeading3>
            <span className={styles.typeBadge}>{project.type}</span>
          </div>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close project dialog"
          >
            <FiX size={18} />
          </button>
        </div>

        <div className={styles.scrollBody} data-inner-scroll="true">
          <ProjectGallery title={project.title} images={gallery} />

          <div className={styles.header}>
            <p className={styles.subtitle}>{project.subtitle}</p>
            <p className={styles.desc}>{project.desc}</p>
          </div>

          <div className={styles.grid}>
            <div className={styles.box}>
              <h4 className={styles.boxTitle}>Key Contributions &amp; Features</h4>
              <ul className={styles.featureList}>
                {project.features.map((feat) => (
                  <li key={feat} className={styles.featureItem}>
                    <FiCheckCircle size={15} className={styles.featureIcon} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.box}>
              <h4 className={styles.boxTitle}>Technology Stack</h4>
              <div className={styles.techWrap}>
                {project.tech.map((t) => (
                  <span key={t} className={styles.techPill}>
                    {t}
                  </span>
                ))}
              </div>

              <div className={styles.actions}>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.actionBtn}
                  >
                    <span>Live Preview</span>
                    <FiExternalLink size={14} />
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.actionBtn}
                  >
                    <FaGithub size={15} />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}

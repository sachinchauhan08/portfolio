'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { gsap } from '@/lib/gsap'
import {
  FiArrowUpRight,
  FiCheckCircle,
  FiCloud,
  FiCode,
  FiCompass,
  FiCpu,
  FiLayers,
  FiSettings,
  FiTerminal,
  FiZap,
} from 'react-icons/fi'
import profile from '@/lib/profile'
import SkillBrandIcon from '@/components/ui/SkillBrandIcon'
import AnimatedHeading3 from '@/components/ui/AnimatedHeading3'
import ClipSlideText from '@/components/ui/ClipSlideText'
import styles from '@/styles/sections/SkillsSection.module.css'

const CATEGORY_ICONS = {
  'ai-llm': FiCpu,
  'ai-dev-tools': FiZap,
  'cloud-infra': FiCloud,
  'full-stack': FiCode,
  'dev-tools': FiSettings,
}

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Stack' },
  { id: 'handsOn', label: 'Hands-on' },
  { id: 'exploring', label: 'Exploring' },
]

function getSkillKey(groupId, status, name) {
  return `${groupId}:${status}:${name}`
}

function SkillTile({ skill, groupId, status, isInspected, onSelect, onHover }) {
  const isHandsOn = status === 'handsOn'
  const key = getSkillKey(groupId, status, skill.name)

  return (
    <button
      type="button"
      onClick={() => onSelect(key)}
      onMouseEnter={() => onHover(key)}
      onFocus={() => onHover(key)}
      className={`${styles.skillTile} ${isHandsOn ? styles.skillHandsOn : styles.skillExploring} ${
        isInspected ? styles.skillTileActive : ''
      }`}
      aria-pressed={isInspected}
      aria-label={`${skill.name} — ${isHandsOn ? 'Hands-on' : 'Currently Exploring'}: ${skill.detail}`}
    >
      <span className={styles.skillIcon}>
        <SkillBrandIcon name={skill.name} size={14} />
      </span>
      <span className={styles.skillName}>{skill.name}</span>
    </button>
  )
}

export default function SkillsSection() {
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const railRef = useRef(null)
  const stageRef = useRef(null)

  const showcase = useMemo(() => profile.skillShowcase || [], [])

  const [activeFilter, setActiveFilter] = useState('all')
  const [activeGroupId, setActiveGroupId] = useState(() => showcase[0]?.id || '')
  const [selectedSkillKey, setSelectedSkillKey] = useState(null)
  const [hoveredSkillKey, setHoveredSkillKey] = useState(null)

  const counts = useMemo(() => {
    const handsOn = showcase.reduce((sum, g) => sum + (g.handsOn?.length || 0), 0)
    const exploring = showcase.reduce((sum, g) => sum + (g.exploring?.length || 0), 0)
    return { all: handsOn + exploring, handsOn, exploring }
  }, [showcase])

  const activeGroup = useMemo(() => {
    return showcase.find((g) => g.id === activeGroupId) || showcase[0] || null
  }, [showcase, activeGroupId])

  const activeLists = useMemo(() => {
    if (!activeGroup) return { handsOn: [], exploring: [], all: [] }
    const handsOn = activeFilter === 'exploring' ? [] : activeGroup.handsOn || []
    const exploring = activeFilter === 'handsOn' ? [] : activeGroup.exploring || []
    const all = [
      ...handsOn.map((skill) => ({ skill, status: 'handsOn', key: getSkillKey(activeGroup.id, 'handsOn', skill.name) })),
      ...exploring.map((skill) => ({ skill, status: 'exploring', key: getSkillKey(activeGroup.id, 'exploring', skill.name) })),
    ]
    return { handsOn, exploring, all }
  }, [activeGroup, activeFilter])

  const inspectedItem = useMemo(() => {
    const lookupKey = hoveredSkillKey || selectedSkillKey
    if (lookupKey) {
      const found = activeLists.all.find((item) => item.key === lookupKey)
      if (found) return found
    }
    return activeLists.all[0] || null
  }, [activeLists.all, hoveredSkillKey, selectedSkillKey])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const scroller = document.querySelector('main')
    if (!scroller) return

    let isActive = false
    const isMobileOrTablet = typeof window !== 'undefined' && window.innerWidth <= 1024

    function resetAnim() {
      const letters = section.querySelectorAll('[data-clip-letter]')
      gsap.killTweensOf([headerRef.current, railRef.current, stageRef.current, letters])
      gsap.set(headerRef.current, { opacity: 0, y: 24 })
      gsap.set(railRef.current, { opacity: 0, x: -20 })
      gsap.set(stageRef.current, { opacity: 0, y: 20, scale: 0.99 })
      if (letters.length) {
        gsap.set(letters, { y: '-115%', opacity: 0 })
      }
    }

    function playAnim() {
      resetAnim()
      const letters = section.querySelectorAll('[data-clip-letter]')
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      gsap.to(headerRef.current, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
      gsap.to(railRef.current, { opacity: 1, x: 0, duration: 0.55, ease: 'power2.out', delay: 0.12 })
      gsap.to(stageRef.current, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'power3.out', delay: 0.18 })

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
    return () => scroller.removeEventListener('scroll', onScroll)
  }, [])

  function handleSelectGroup(groupId) {
    setActiveGroupId(groupId)
    setSelectedSkillKey(null)
    setHoveredSkillKey(null)
  }

  function handleFilterChange(filterId) {
    setActiveFilter(filterId)
    setSelectedSkillKey(null)
    setHoveredSkillKey(null)
  }

  const ActiveIcon = activeGroup ? CATEGORY_ICONS[activeGroup.id] || FiTerminal : FiLayers

  return (
    <section ref={sectionRef} className={styles.section} id="skills">
      <div className={styles.bgGlow} aria-hidden />
      <div className={styles.gridLines} aria-hidden />

      <div className={styles.container} data-inner-scroll>
        {/* Editorial Header */}
        <header ref={headerRef} className={styles.header}>
          <div className={styles.eyebrowWrap}>
            <span className={styles.eyebrowDot} aria-hidden />
            <span className={styles.eyebrowLine} aria-hidden />
            <ClipSlideText text="Capabilities & Technical Architecture" className={styles.eyebrow} />
          </div>

          <div className={styles.headerMain}>
            <div className={styles.headerCopy}>
              <h2 className={styles.title}>
                <ClipSlideText text="Skills &" />{' '}
                <ClipSlideText
                  text="Specializations"
                  className={styles.titleAccent}
                  letterClassName={styles.titleAccentLetter}
                />
              </h2>
              <p className={styles.subtitle}>
                Production-tested engineering stack paired with active exploration across modern AI,
                agentic tools, and cloud infrastructure.
              </p>
            </div>

            <div className={styles.controlsWrap}>
              <div
                className={styles.filterGroup}
                role="tablist"
                aria-label="Filter skills by experience level"
              >
                {FILTER_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    aria-selected={activeFilter === opt.id}
                    onClick={() => handleFilterChange(opt.id)}
                    className={`${styles.filterBtn} ${
                      activeFilter === opt.id ? styles.filterBtnActive : ''
                    }`}
                  >
                    <span>{opt.label}</span>
                    <span className={styles.filterCount}>{counts[opt.id]}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </header>

        {/* Master-Detail Capability Matrix */}
        <div className={styles.matrixLayout}>
          {/* Left Rail: Specialization Pillars */}
          <nav
            ref={railRef}
            className={styles.domainRail}
            aria-label="Skill specialization domains"
          >
            {showcase.map((group, idx) => {
              const Icon = CATEGORY_ICONS[group.id] || FiTerminal
              const handsOnCount = activeFilter === 'exploring' ? 0 : group.handsOn?.length || 0
              const exploringCount = activeFilter === 'handsOn' ? 0 : group.exploring?.length || 0
              const visibleCount = handsOnCount + exploringCount
              const isSelected = activeGroup?.id === group.id

              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => handleSelectGroup(group.id)}
                  className={`${styles.railItem} ${isSelected ? styles.railItemActive : ''}`}
                  aria-current={isSelected ? 'true' : undefined}
                >
                  <div className={styles.railIconWrap}>
                    <Icon size={16} />
                  </div>

                  <div className={styles.railText}>
                    <div className={styles.railTitleRow}>
                      <span className={styles.railIndex}>{String(idx + 1).padStart(2, '0')}</span>
                      <span className={styles.railTitle}>{group.category}</span>
                    </div>
                    <span className={styles.railTagline}>{group.tagline}</span>
                  </div>

                  <div className={styles.railMeta}>
                    {group.isAI && <span className={styles.aiPill}>AI</span>}
                    <span className={styles.railCount}>{String(visibleCount).padStart(2, '0')}</span>
                  </div>
                </button>
              )
            })}
          </nav>

          {/* Right Stage: Active Domain Matrix & Live Inspector */}
          {activeGroup && (
            <article
              ref={stageRef}
              className={styles.stageCard}
            >
              {/* Stage Header */}
              <div className={styles.stageHeader}>
                <div className={styles.stageTitleGroup}>
                  <div className={styles.stageIconWrap}>
                    <ActiveIcon size={19} />
                  </div>
                  <div className={styles.stageTitleCopy}>
                    <div className={styles.stageTitleRow}>
                      <AnimatedHeading3 className={styles.stageTitle} triggerOnScroll={false}>
                        {activeGroup.category}
                      </AnimatedHeading3>
                      {activeGroup.isAI && <span className={styles.stageAiBadge}>AI Focus</span>}
                    </div>
                    <p className={styles.stageTagline}>{activeGroup.tagline}</p>
                  </div>
                </div>

                <div className={styles.stageStats}>
                  <span className={styles.statChip}>
                    <FiCheckCircle size={11} className={styles.statIconHandsOn} />
                    <span>{activeLists.handsOn.length} Hands-on</span>
                  </span>
                  <span className={styles.statChip}>
                    <FiCompass size={11} className={styles.statIconExploring} />
                    <span>{activeLists.exploring.length} Exploring</span>
                  </span>
                </div>
              </div>

              <div className={styles.stageDivider} />

              {/* Skill Tiles Body */}
              <div
                className={styles.stageBody}
                onMouseLeave={() => setHoveredSkillKey(null)}
              >
                {activeLists.handsOn.length > 0 && (
                  <div className={styles.tierBlock}>
                    <div className={styles.tierHeader}>
                      <FiCheckCircle size={12} className={styles.tierIconHandsOn} />
                      <span className={styles.tierLabel}>Production &amp; Hands-on</span>
                      <span className={styles.tierLine} aria-hidden />
                      <span className={styles.tierCount}>{activeLists.handsOn.length}</span>
                    </div>

                    <div className={styles.tilesGrid}>
                      {activeLists.handsOn.map((skill) => {
                        const key = getSkillKey(activeGroup.id, 'handsOn', skill.name)
                        return (
                          <SkillTile
                            key={key}
                            skill={skill}
                            groupId={activeGroup.id}
                            status="handsOn"
                            isInspected={inspectedItem?.key === key}
                            onSelect={setSelectedSkillKey}
                            onHover={setHoveredSkillKey}
                          />
                        )
                      })}
                    </div>
                  </div>
                )}

                {activeLists.exploring.length > 0 && (
                  <div className={styles.tierBlock}>
                    <div className={styles.tierHeader}>
                      <FiCompass size={12} className={styles.tierIconExploring} />
                      <span className={styles.tierLabel}>Currently Exploring</span>
                      <span className={styles.tierLine} aria-hidden />
                      <span className={styles.tierCount}>{activeLists.exploring.length}</span>
                    </div>

                    <div className={styles.tilesGrid}>
                      {activeLists.exploring.map((skill) => {
                        const key = getSkillKey(activeGroup.id, 'exploring', skill.name)
                        return (
                          <SkillTile
                            key={key}
                            skill={skill}
                            groupId={activeGroup.id}
                            status="exploring"
                            isInspected={inspectedItem?.key === key}
                            onSelect={setSelectedSkillKey}
                            onHover={setHoveredSkillKey}
                          />
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Live Skill Inspector Dock */}
              {inspectedItem && (
                <div className={styles.inspectorDock} aria-live="polite">
                  <div className={styles.inspectorLeft}>
                    <div className={styles.inspectorIcon}>
                      <SkillBrandIcon name={inspectedItem.skill.name} size={18} />
                    </div>
                    <div className={styles.inspectorContent}>
                      <div className={styles.inspectorTop}>
                        <span className={styles.inspectorName}>{inspectedItem.skill.name}</span>
                        <span
                          className={`${styles.inspectorBadge} ${
                            inspectedItem.status === 'handsOn'
                              ? styles.badgeHandsOn
                              : styles.badgeExploring
                          }`}
                        >
                          {inspectedItem.status === 'handsOn' ? 'Hands-on' : 'Exploring'}
                        </span>
                      </div>
                      <p className={styles.inspectorDetail}>{inspectedItem.skill.detail}</p>
                    </div>
                  </div>

                  <span className={styles.inspectorHint}>
                    <FiArrowUpRight size={12} aria-hidden />
                    <span>Select any tech</span>
                  </span>
                </div>
              )}
            </article>
          )}
        </div>
      </div>
    </section>
  )
}

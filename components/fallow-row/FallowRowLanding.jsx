'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './FallowRow.module.css';
import SplitWords from './SplitWords';
import {
  TilledSoilCanvas,
  VarietyPlateCanvas,
  ContourPlateCanvas,
} from './SeedCanvases';
import {
  HERO_DATA,
  MANIFESTO_SENTENCE,
  VARIETIES,
  ARTIFACT_DATA,
  SEASON_DATA,
  PRICE_TABLE,
  FAQ_ITEMS,
  FOOTER_DATA,
} from '@/data/fallowRow';

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function stageProgress(el) {
  if (!el) return 0;
  const rect = el.getBoundingClientRect();
  const total = el.offsetHeight - window.innerHeight;
  if (total <= 0) return 0;
  return clamp01(-rect.top / total);
}

export default function FallowRowLanding() {
  const heroRef = useRef(null);
  const manifestoRef = useRef(null);
  const railRef = useRef(null);
  const railTrackRef = useRef(null);
  const artifactRef = useRef(null);
  const seasonRef = useRef(null);

  const phaseRef = useRef(0);
  const chapterRef = useRef(0);

  const [artifactPhase, setArtifactPhase] = useState(0);
  const [seasonChapter, setSeasonChapter] = useState(0);

  // Single scroll handler driving all :root CSS custom properties
  useEffect(() => {
    const root = document.documentElement;
    let rafId = 0;

    const measureRail = () => {
      const track = railTrackRef.current;
      if (!track) return;
      const overflow = Math.max(0, track.scrollWidth - window.innerWidth);
      root.style.setProperty('--rail-overflow', `${overflow}px`);
    };

    const update = () => {
      rafId = 0;

      // 1. Hero (3 independent variables + bottom meta fade)
      const pHero = stageProgress(heroRef.current);
      const heroY = -90 * Math.pow(pHero, 0.88);
      const heroScale = 1 - 0.26 * Math.pow(pHero, 1.15);
      const heroAlpha = 1 - clamp01((pHero - 0.22) / 0.68);
      const heroMetaAlpha = 1 - clamp01(pHero * 1.65);

      root.style.setProperty('--hero-type-y', `${heroY.toFixed(2)}px`);
      root.style.setProperty('--hero-type-scale', heroScale.toFixed(4));
      root.style.setProperty('--hero-type-alpha', heroAlpha.toFixed(4));
      root.style.setProperty('--hero-meta-alpha', heroMetaAlpha.toFixed(4));

      // 2. Manifesto (clip-path wipe + slight scale)
      const pManifesto = stageProgress(manifestoRef.current);
      root.style.setProperty('--manifesto-wipe', `${(pManifesto * 100).toFixed(2)}%`);
      root.style.setProperty('--manifesto-scale', (1 + 0.05 * pManifesto).toFixed(4));

      // 3. Horizontal card rail
      const pRail = stageProgress(railRef.current);
      root.style.setProperty('--rail-progress', pRail.toFixed(4));

      // 4. Printed artifact (6 CSS properties + discrete phase index)
      const pArt = stageProgress(artifactRef.current);
      const packetAlpha = clamp01(pArt / 0.16);
      const packetEnter = 38 * (1 - clamp01(pArt / 0.24));
      const packetScale = 0.78 + 0.22 * clamp01(pArt / 0.34);
      const packetCut = clamp01((pArt - 0.72) / 0.24);
      const packetCopyX = -18 * pArt;

      root.style.setProperty('--packet-alpha', packetAlpha.toFixed(4));
      root.style.setProperty('--packet-enter', `${packetEnter.toFixed(2)}px`);
      root.style.setProperty('--packet-scale', packetScale.toFixed(4));
      root.style.setProperty('--packet-cut', packetCut.toFixed(4));
      root.style.setProperty('--packet-meter', pArt.toFixed(4));
      root.style.setProperty('--packet-copy-x', `${packetCopyX.toFixed(2)}px`);

      const nextPhase = Math.min(3, Math.floor(pArt * 4));
      if (nextPhase !== phaseRef.current) {
        phaseRef.current = nextPhase;
        setArtifactPhase(nextPhase);
      }

      // 5. Parallax season band + discrete chapter swap
      const pSeason = stageProgress(seasonRef.current);
      const seasonY = -4 + 8 * pSeason;
      const seasonScale = 1.1 - 0.045 * pSeason;

      root.style.setProperty('--season-y', `${seasonY.toFixed(3)}%`);
      root.style.setProperty('--season-scale', seasonScale.toFixed(4));

      const nextChapter = Math.min(2, Math.floor(pSeason * 3));
      if (nextChapter !== chapterRef.current) {
        chapterRef.current = nextChapter;
        setSeasonChapter(nextChapter);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    const onResize = () => {
      measureRail();
      onScroll();
    };

    measureRail();
    update();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // Single IntersectionObserver at threshold 0.12 for ~200 per-atom reveals
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('[data-rev]'));
    els.forEach((el) => {
      const delay = el.getAttribute('data-d');
      if (delay) {
        el.style.setProperty('--d', `${delay}ms`);
      }
    });

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((el) => el.setAttribute('data-rev', 'in'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-rev', 'in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    els.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const currentPhase = ARTIFACT_DATA.phases[artifactPhase] || ARTIFACT_DATA.phases[0];

  return (
    <div className={styles.pageRoot}>
      {/* Top Editorial Nav */}
      <header className={styles.topNav}>
        <a href="#stage-hero" className={styles.wordmark} data-rev="" data-d="0">
          <span>FALLOW</span>
          <span className={styles.wordmarkRed}>ROW</span>
        </a>
        <nav className={styles.navLinks} aria-label="Catalogue sections">
          {FOOTER_DATA.links.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              className={`${styles.mono} ${styles.navLink}`}
              data-rev=""
              data-d={String((idx + 1) * 45)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        {/* ─── STAGE 1: Poster Hero on Three Variables ───────────────────────── */}
        <section id="stage-hero" ref={heroRef} className={styles.stageHero} aria-label="Fallow Row Hero">
          <div className={styles.stickyInner}>
            <TilledSoilCanvas />

            <div className={styles.heroCenter}>
              <div className={styles.heroLockup}>
                <span className={`${styles.display} ${styles.heroLineEyebrow}`}>
                  {HERO_DATA.eyebrow}
                </span>
                <h1 className={`${styles.display} ${styles.heroLineBrand}`}>
                  {HERO_DATA.brand}
                </h1>
              </div>
            </div>

            <div className={styles.heroMetaBar}>
              {HERO_DATA.meta.map((item, idx) => (
                <div
                  key={item.label}
                  className={styles.heroMetaItem}
                  data-rev=""
                  data-d={String(idx * 65)}
                >
                  <span className={`${styles.mono} ${styles.heroMetaLabel}`}>{item.label}</span>
                  <span className={`${styles.mono} ${styles.heroMetaValue}`}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── STAGE 2: Clip-Wipe Manifesto ──────────────────────────────────── */}
        <section
          id="stage-manifesto"
          ref={manifestoRef}
          className={styles.stageManifesto}
          aria-label="Manifesto"
        >
          <div className={`${styles.stickyInner} ${styles.manifestoInner}`}>
            <span className={`${styles.mono} ${styles.manifestoEyebrow}`} data-rev="" data-d="0">
              02 / HOUSE PRINCIPLE
            </span>
            <div className={styles.manifestoBox}>
              <p className={styles.manifestoBase}>
                <SplitWords text={MANIFESTO_SENTENCE} />
              </p>
              <p className={styles.manifestoFill} aria-hidden="true">
                <SplitWords text={MANIFESTO_SENTENCE} />
              </p>
            </div>
          </div>
        </section>

        {/* ─── STAGE 3: Horizontal Card Rail ─────────────────────────────────── */}
        <section
          id="stage-rail"
          ref={railRef}
          className={styles.stageRail}
          aria-label="Spring Varieties"
        >
          <div className={styles.stickyInner}>
            <div className={styles.railHeader}>
              <div>
                <span className={styles.mono} data-rev="" data-d="0">
                  03 / SPRING VARIETIES
                </span>
                <h2 className={`${styles.display} ${styles.railTitle}`}>
                  <SplitWords text="SIX OPEN-POLLINATED LOTS" />
                </h2>
              </div>
              <span className={`${styles.mono} ${styles.railHint}`} data-rev="" data-d="90">
                SCROLL TO WALK THE BENCH →
              </span>
            </div>

            <div className={styles.railViewport}>
              <div ref={railTrackRef} className={styles.railTrack}>
                {VARIETIES.map((v, idx) => (
                  <article
                    key={v.id}
                    className={styles.card}
                    data-rev=""
                    data-d={String(idx * 55)}
                  >
                    <div className={styles.cardPlateWrap}>
                      <VarietyPlateCanvas plateStyle={v.plateStyle} code={v.code} variant="card" />
                    </div>
                    <div className={styles.cardBody}>
                      <h3
                        className={`${styles.display} ${styles.cardTitle}`}
                        data-rev=""
                        data-d={String(idx * 55 + 40)}
                      >
                        {v.title}
                      </h3>
                      <div className={styles.cardMetaRow}>
                        <span
                          className={`${styles.mono} ${styles.cardType}`}
                          data-rev=""
                          data-d={String(idx * 55 + 65)}
                        >
                          {v.type}
                        </span>
                        <span
                          className={`${styles.mono} ${styles.cardPrice}`}
                          data-rev=""
                          data-d={String(idx * 55 + 85)}
                        >
                          {v.price}
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <div className={styles.railMeterWrap}>
                <span className={styles.mono}>BENCH PROGRESS</span>
                <div className={styles.railMeterTrack}>
                  <div className={styles.railMeterFill} />
                </div>
                <span className={styles.mono}>01 — 06</span>
              </div>
            </div>
          </div>
        </section>

        {/* ─── STAGE 4: The Printed Artifact ─────────────────────────────────── */}
        <section
          id="stage-artifact"
          ref={artifactRef}
          className={styles.stageArtifact}
          aria-label="Printed Seed Packet"
        >
          <div className={styles.stickyInner}>
            <div className={styles.artifactGrid}>
              <div className={styles.artifactCopy}>
                <span
                  className={`${styles.mono} ${styles.artifactEyebrow}`}
                  data-rev=""
                  data-d="0"
                >
                  {ARTIFACT_DATA.eyebrow}
                </span>
                <h2 className={`${styles.display} ${styles.artifactHeadline}`}>
                  <SplitWords text={ARTIFACT_DATA.headline} />
                </h2>
                <p className={styles.artifactLede}>
                  <SplitWords text={ARTIFACT_DATA.lede} step={24} />
                </p>

                <div className={styles.cueList}>
                  {ARTIFACT_DATA.cues.map((cue, idx) => {
                    const isLit = idx <= artifactPhase;
                    return (
                      <div
                        key={cue.index}
                        className={`${styles.cueItem} ${isLit ? styles.cueActive : ''}`}
                        data-rev=""
                        data-d={String(idx * 65)}
                      >
                        <span className={`${styles.mono} ${styles.cueNum}`}>{cue.index}</span>
                        <div>
                          <div className={`${styles.mono} ${styles.cueTitle}`}>{cue.title}</div>
                          <p className={styles.cueDetail}>{cue.detail}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className={styles.statusBar}>
                  <span className={styles.statusDot} aria-hidden="true" />
                  <span className={`${styles.mono} ${styles.statusText}`}>
                    {currentPhase.status}
                  </span>
                </div>
              </div>

              <div className={styles.artifactStageRight}>
                <div className={styles.packetOuter}>
                  <div className={styles.packetPerforation} aria-hidden="true" />

                  <div className={styles.packetHeader}>
                    <div className={`${styles.mono} ${styles.packetHouseRef}`}>
                      {ARTIFACT_DATA.packet.houseRef}
                    </div>
                    <h3 className={`${styles.display} ${styles.packetVariety}`}>
                      {ARTIFACT_DATA.packet.variety}
                    </h3>
                    <div className={`${styles.mono} ${styles.packetHouseRef}`}>
                      {ARTIFACT_DATA.packet.sub}
                    </div>
                  </div>

                  <div className={styles.packetPlate}>
                    <VarietyPlateCanvas plateStyle="solanum" code="FR-01" variant="artifact" />
                  </div>

                  <div className={styles.packetFoot}>
                    <div className={styles.packetRow} data-rev="" data-d="40">
                      <span className={`${styles.mono} ${styles.packetKey}`}>LOT NO.</span>
                      <span className={`${styles.mono} ${styles.packetVal}`}>{currentPhase.lot}</span>
                    </div>
                    <div className={styles.packetRow} data-rev="" data-d="85">
                      <span className={`${styles.mono} ${styles.packetKey}`}>TEST RESULT</span>
                      <span className={`${styles.mono} ${styles.packetVal}`}>
                        {currentPhase.testResult}
                      </span>
                    </div>
                    <div className={styles.packetRow} data-rev="" data-d="130">
                      <span className={`${styles.mono} ${styles.packetKey}`}>SOWING DATES</span>
                      <span className={`${styles.mono} ${styles.packetVal}`}>
                        {currentPhase.dates}
                      </span>
                    </div>
                  </div>
                </div>

                <div className={styles.packetMeterTrack} aria-hidden="true">
                  <div className={styles.packetMeterFill} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── STAGE 5: Parallax Season Band ─────────────────────────────────── */}
        <section
          id="stage-season"
          ref={seasonRef}
          className={styles.stageSeason}
          aria-label="Field Year"
        >
          <div className={styles.stickyInner}>
            <div className={styles.seasonCanvasWrap}>
              <ContourPlateCanvas />
            </div>

            <div className={styles.seasonContent}>
              <div>
                <div className={`${styles.mono} ${styles.seasonEyebrow}`} data-rev="" data-d="0">
                  {SEASON_DATA.eyebrow}
                </div>
                <h2 className={`${styles.display} ${styles.seasonHeadline}`}>
                  <SplitWords text={SEASON_DATA.headline} />
                </h2>
              </div>

              <div className={styles.chaptersRow}>
                {SEASON_DATA.chapters.map((ch, idx) => {
                  const isActive = idx === seasonChapter;
                  return (
                    <article
                      key={ch.num}
                      className={`${styles.chapter} ${isActive ? styles.chapterActive : ''}`}
                      data-rev=""
                      data-d={String(idx * 70)}
                    >
                      <div
                        className={`${styles.mono} ${styles.chapterLabel}`}
                        data-rev=""
                        data-d={String(idx * 70 + 40)}
                      >
                        {ch.num} · {ch.label}
                      </div>
                      <h3 className={`${styles.display} ${styles.chapterTitle}`}>{ch.title}</h3>
                      <p className={styles.chapterCopy}>{ch.copy}</p>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ─── BAND 6: Ruled Price Table ─────────────────────────────────────── */}
        <section id="band-ledger" className={styles.normalBand} aria-label="Spring Price Ledger">
          <div className={styles.bandHeader}>
            <div>
              <span className={styles.mono} data-rev="" data-d="0">
                {PRICE_TABLE.eyebrow}
              </span>
              <h2 className={`${styles.display} ${styles.bandHeadline}`}>
                <SplitWords text={PRICE_TABLE.headline} />
              </h2>
            </div>
            <a href="#stage-rail" className={`${styles.mono} ${styles.actionBtn}`} data-rev="" data-d="80">
              INSPECT PLATES ↑
            </a>
          </div>

          <div className={styles.tableWrap}>
            <table className={styles.priceTable}>
              <thead>
                <tr>
                  {PRICE_TABLE.columns.map((col, idx) => (
                    <th
                      key={col}
                      className={`${styles.mono} ${col === 'PRICE' ? styles.tablePriceHeader : ''}`}
                      data-rev=""
                      data-d={String(idx * 40)}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PRICE_TABLE.rows.map((row, rIdx) => (
                  <tr key={row.code} data-rev="" data-d={String(rIdx * 45)}>
                    <td className={styles.mono} data-rev="" data-d={String(rIdx * 45 + 15)}>
                      {row.code}
                    </td>
                    <td className={styles.tableVariety} data-rev="" data-d={String(rIdx * 45 + 30)}>
                      {row.variety}
                    </td>
                    <td className={styles.tableBotanical} data-rev="" data-d={String(rIdx * 45 + 45)}>
                      {row.botanical}
                    </td>
                    <td className={styles.mono} data-rev="" data-d={String(rIdx * 45 + 60)}>
                      {row.weight}
                    </td>
                    <td className={styles.mono} data-rev="" data-d={String(rIdx * 45 + 75)}>
                      {row.germ}
                    </td>
                    <td className={styles.mono} data-rev="" data-d={String(rIdx * 45 + 90)}>
                      {row.sowing}
                    </td>
                    <td
                      className={`${styles.mono} ${styles.tablePrice}`}
                      data-rev=""
                      data-d={String(rIdx * 45 + 100)}
                    >
                      {row.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ─── BAND 7: Native Details FAQ ────────────────────────────────────── */}
        <section id="band-faq" className={styles.normalBand} aria-label="Frequently Asked Questions">
          <div className={styles.bandHeader}>
            <div>
              <span className={styles.mono} data-rev="" data-d="0">
                07 / BENCH NOTES
              </span>
              <h2 className={`${styles.display} ${styles.bandHeadline}`}>
                <SplitWords text="SEED HOUSE QUESTIONS" />
              </h2>
            </div>
          </div>

          <div className={styles.faqList}>
            {FAQ_ITEMS.map((item, idx) => (
              <details key={item.q} className={styles.faqItem}>
                <summary
                  className={styles.faqSummary}
                  data-rev=""
                  data-d={String(idx * 55)}
                >
                  <span className={styles.faqQuestion}>{item.q}</span>
                  <span className={`${styles.mono} ${styles.faqIcon}`}>+ / −</span>
                </summary>
                <p className={styles.faqAnswer}>{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      {/* ─── BAND 8: Dark Footer ─────────────────────────────────────────────── */}
      <footer className={styles.footer}>
        <div className={styles.footerTop}>
          <div>
            <span className={styles.mono} data-rev="" data-d="0">
              {FOOTER_DATA.eyebrow}
            </span>
            <div className={`${styles.display} ${styles.footerWordmark}`} data-rev="" data-d="50">
              <span>{FOOTER_DATA.brandLeft} </span>
              <span className={styles.wordmarkRed}>{FOOTER_DATA.brandRight}</span>
            </div>
          </div>

          <nav className={styles.footerNav} aria-label="Footer navigation">
            {FOOTER_DATA.links.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                className={`${styles.mono} ${styles.footerLink}`}
                data-rev=""
                data-d={String(idx * 45)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className={styles.footerLines}>
          {FOOTER_DATA.lines.map((line, idx) => (
            <span
              key={line}
              className={`${styles.mono} ${styles.footerLine}`}
              data-rev=""
              data-d={String(idx * 60)}
            >
              {line}
            </span>
          ))}
        </div>
      </footer>
    </div>
  );
}

'use client'

import styles from '@/styles/ClipSlideText.module.css'

/**
 * Splits text into word wrappers and overflow-clipped letter spans
 * for vertical text clip slide-down animations driven by GSAP.
 */
export default function ClipSlideText({
  text,
  className = '',
  letterClassName = '',
  dataAttr = 'data-clip-letter',
}) {
  const words = text.split(' ')
  const letterProps = { [dataAttr]: '' }

  return (
    <span className={`${styles.root} ${className}`} aria-label={text}>
      {words.map((word, wordIdx) => (
        <span key={`${word}-${wordIdx}`} className={styles.word} aria-hidden="true">
          {Array.from(word).map((char, charIdx) => (
            <span key={`${char}-${charIdx}`} className={styles.slot}>
              <span
                {...letterProps}
                className={`${styles.letter} ${letterClassName}`}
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

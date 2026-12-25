'use client';

import styles from './FallowRow.module.css';

export default function SplitWords({ text, baseDelay = 0, step = 38, className = '', noReveal = false }) {
  const words = text.split(' ');

  return (
    <span className={`${styles.splitWrap} ${className}`}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className={styles.wordSlot}>
          <span
            className={noReveal ? styles.wordStatic : styles.wordSpan}
            data-rev={noReveal ? undefined : ''}
            data-d={noReveal ? undefined : String(baseDelay + idx * step)}
          >
            {word}
          </span>
          {idx < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </span>
  );
}

import React from 'react'
import styles from './WikalaCautionTape.module.css'

export function WikalaCautionTape({
  text = 'ADVERTISEMENT /// ADVERTISEMENT /// ADVERTISEMENT /// ADVERTISEMENT /// ',
  rotation = -5,
  top = '65%',
  className = '',
  zIndex = 20,
}) {
  // Repeat string to guarantee smooth infinite marquee loop
  const repeatedText = `${text} ${text} ${text} `

  const style = {
    top,
    transform: `rotate(${rotation}deg)`,
    zIndex,
  }

  return (
    <div
      className={`${styles.tapeContainer} ${className}`}
      style={style}
      aria-hidden="true"
    >
      <div className={styles.tapeTrack}>
        <span>{repeatedText}</span>
        <span>{repeatedText}</span>
      </div>
    </div>
  )
}


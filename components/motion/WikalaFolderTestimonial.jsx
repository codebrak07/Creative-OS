import React, { useState } from 'react'
import styles from './WikalaFolderTestimonial.module.css'

export function WikalaFolderTestimonial({
  name = 'Daniel Okafor',
  location = 'London, UK',
  quote = 'They cut the wasted spend first. Same budget, almost twice the sign-ups every month.',
  role = 'Founder & CEO',
  stars = 5,
  isOpen = false,
  onToggle,
  className = '',
}) {
  const [internalOpen, setInternalOpen] = useState(false)
  const activeOpen = onToggle ? isOpen : internalOpen

  const handleInteraction = () => {
    if (onToggle) {
      onToggle()
    } else {
      setInternalOpen((prev) => !prev)
    }
  }

  const starString = '★'.repeat(Math.max(1, Math.min(5, stars)))

  return (
    <article
      className={`${styles.folderWrapper} ${activeOpen ? styles.isOpen : ''} ${className}`}
      onClick={handleInteraction}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          handleInteraction()
        }
      }}
      tabIndex={0}
      role="button"
      aria-expanded={activeOpen}
      aria-label={`Testimonial folder for ${name}, ${location}`}
    >
      {/* Layer 1: Dark Tab */}
      <div className={styles.folderTab} aria-label={`${stars} out of 5 stars`}>
        {starString}
      </div>

      <div className={styles.folderBody}>
        {/* Layer 2: White Sliding Quote Sheet */}
        <blockquote className={styles.folderSheet}>
          <p>“{quote}”</p>
        </blockquote>

        {/* Layer 3: Yellow Front Pocket */}
        <div className={styles.folderPocket}>
          <div className={styles.pocketHeader}>
            <span>{location}</span>
            <span>+</span>
          </div>
          <div>
            <h3 className={styles.pocketName}>
              {name}
              <span className={styles.verifiedBadge} aria-label="Verified Client">
                ✓
              </span>
            </h3>
            {role && <div className={styles.pocketRole}>{role}</div>}
          </div>
        </div>
      </div>
    </article>
  )
}

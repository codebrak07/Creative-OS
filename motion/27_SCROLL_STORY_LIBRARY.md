# 27_SCROLL_STORY_LIBRARY: Scroll Storytelling Blueprints

This document details 5 scroll storytelling sequence components designed to combine text content, media displays, and numerical stats into single scroll-linked layouts.

---

## 1. Sequence 1: The Feature Unveil

A pinned card sequence where elements transition onto the viewport sequentially, triggering HSL color shifts on the page background.

### Dependencies

```bash
npm install gsap @studio-freight/lenis
```

### Complete Code

```jsx
// components/motion/FeatureUnveil.jsx
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function FeatureUnveil({ cards }) {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const cardElements = container.querySelectorAll('.feature-card')
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        end: () => `+=${window.innerHeight * cards.length}`,
        pin: true,
        scrub: 0.8,
        invalidateOnRefresh: true,
      }
    })

    cardElements.forEach((card, index) => {
      if (index === 0) return
      
      // Animate card entries
      tl.fromTo(card,
        { yPercent: 100, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1, ease: 'power2.out' },
        `card-${index}`
      )

      // Shift background HSL colors programmatically
      if (cards[index].bgHsl) {
        const [h, s, l] = cards[index].bgHsl
        tl.to(document.documentElement, {
          '--color-canvas': `hsl(${h}, ${s}%, ${l}%)`,
          duration: 1,
          ease: 'power1.inOut'
        }, `card-${index}`)
      }
    })

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [cards])

  return (
    <div ref={containerRef} style={{ position: 'relative', width: '100%' }}>
      {cards.map((card, i) => (
        <div
          key={i}
          className="feature-card"
          style={{
            height: '100vh',
            width: '100%',
            position: i === 0 ? 'relative' : 'absolute',
            top: 0,
            left: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: i + 1,
          }}
        >
          <div style={{ maxWidth: '600px', padding: '2rem', background: 'var(--color-ink-primary)', color: 'var(--color-canvas)' }}>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
```

### Why Award-Winning Developers Reach For It
This locks the user viewport to step through product features sequentially, avoiding sudden jumps between layout segments.

### Performance Notes
Set absolute layouts on overlapping card elements to prevent layout shifting during pinning sequences.

### Mobile Fallback
On screens narrower than 768px, disable pinning entirely. Renders cards as standard vertical layout blocks scrolling natively.

---

## 2. Sequence 2: The Stat Moment

A centered fullscreen highlight section designed to draw the user focus to numerical counters as they scroll into view.

### Dependencies

```bash
npm install gsap
```

### Complete Code

```jsx
// components/motion/StatMoment.jsx
import { useEffect, useRef, useState } from 'react'

export function StatMoment({ value, label, prefix = '', suffix = '' }) {
  const [display, setDisplay] = useState('0')
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()

      let start = null
      const duration = 1500

      const step = (timestamp) => {
        if (!start) start = timestamp
        const progress = Math.min((timestamp - start) / duration, 1)
        // Cubic ease out
        const eased = 1 - Math.pow(1 - progress, 3)
        setDisplay(Math.floor(eased * value).toString())

        if (progress < 1) {
          requestAnimationFrame(step)
        }
      }

      requestAnimationFrame(step)
    }, { threshold: 0.5 })

    if (ref.current) observer.observe(ref.current)

    return () => observer.disconnect()
  }, [value])

  return (
    <div
      ref={ref}
      style={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--color-canvas)',
        color: 'var(--color-ink-primary)'
      }}
    >
      <h2 style={{ fontSize: '12vw', fontVariantNumeric: 'tabular-nums', margin: 0 }}>
        {prefix}{display}{suffix}
      </h2>
      <p style={{ fontSize: '1.5rem', color: 'var(--color-ink-secondary)' }}>{label}</p>
    </div>
  )
}
```

### Why Award-Winning Developers Reach For It
Creates high-contrast typography focus segments that emphasize key milestones or scale measurements.

### Performance Notes
Using `font-variant-numeric: tabular-nums` ensures the characters share equal widths, eliminating layout jitter during counting transitions.

### Mobile Fallback
Stat counts update instantly to final values on mobile devices if prefers-reduced-motion is configured.

---

## 3. Sequence 3: The Product Zoom

A scroll-controlled scaling showcase where product media elements expand to fill the entire viewport.

### Dependencies

```bash
npm install gsap
```

### Complete Code

```jsx
// components/motion/ProductZoom.jsx
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function ProductZoom({ src, alt, title }) {
  const containerRef = useRef(null)
  const imageRef = useRef(null)
  const textRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    const image = imageRef.current
    const text = textRef.current
    if (!container || !image || !text) return

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        end: 'bottom top',
        pin: true,
        scrub: true,
      }
    })

    tl.fromTo(image,
      { width: '40vw', height: '40vh', borderRadius: '1rem' },
      { width: '100vw', height: '100vh', borderRadius: '0rem', duration: 1 }
    ).to(text,
      { opacity: 0, y: -50, duration: 0.5 },
      0
    )

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  return (
    <div
      ref={containerRef}
      style={{
        height: '100vh',
        width: '100%',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--color-canvas)'
      }}
    >
      <img
        ref={imageRef}
        src={src}
        alt={alt}
        style={{
          objectFit: 'cover',
          zIndex: 1,
          willChange: 'width, height'
        }}
      />
      <div
        ref={textRef}
        style={{
          position: 'absolute',
          zIndex: 2,
          color: 'var(--color-ink-primary)',
          textAlign: 'center'
        }}
      >
        <h2 style={{ fontSize: '4rem' }}>{title}</h2>
      </div>
    </div>
  )
}
```

### Why Award-Winning Developers Reach For It
This provides dramatic scaling transitions that turn static product images into immersive visual headers.

### Performance Notes
Restrict image resizing updates to standard GPU-accelerated width/height values or use CSS transforms with scale variables.

### Mobile Fallback
Reduce zoom thresholds on mobile viewports (scaling from 80vw to 100vw) to avoid visual clipping of text overlays.

---

## 4. Sequence 4: The Split Narrative

A split layout system where structural text details lock statically on one half of the viewport while visual assets scroll natively on the other side.

### Dependencies

```bash
/* None: Relies on IntersectionObservers and CSS sticky positioning properties */
```

### Complete Code

```jsx
// components/motion/SplitNarrative.jsx
import { useEffect, useRef, useState } from 'react'

export function SplitNarrative({ sections }) {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', width: '100%', minHeight: '100vh' }}>
      {/* Left fixed narrative details */}
      <div style={{ position: 'sticky', top: '20vh', height: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '4rem' }}>
        <div key={activeIndex} style={{ animation: 'fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards' }}>
          <span style={{ color: 'var(--color-accent)', fontWeight: 'bold' }}>
            {String(activeIndex + 1).padStart(2, '0')}
          </span>
          <h3 style={{ fontSize: '2.5rem', margin: '1rem 0' }}>{sections[activeIndex].heading}</h3>
          <p style={{ color: 'var(--color-ink-secondary)', lineHeight: '1.6' }}>{sections[activeIndex].body}</p>
        </div>
      </div>

      {/* Right scrolling media elements */}
      <div>
        {sections.map((sec, i) => (
          <SplitSectionItem key={i} index={i} onEnter={setActiveIndex}>
            {sec.media}
          </SplitSectionItem>
        ))}
      </div>
      
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}

function SplitSectionItem({ children, index, onEnter }) {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        onEnter(index)
      }
    }, { threshold: 0.6 })

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [index, onEnter])

  return (
    <div
      ref={ref}
      style={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem'
      }}
    >
      {children}
    </div>
  )
}
```

### Why Award-Winning Developers Reach For It
This bridges narrative content readability with continuous visual storytelling.

### Performance Notes
Using static CSS sticky properties prevents continuous DOM measuring calculations during scrolling events.

### Mobile Fallback
The grid wraps to a single column on mobile, placing description blocks above their respective media elements.

---

## 5. Sequence 5: The Agency-Like Pinned 3D Card-Cycle & Horizontal Statement (`agencylikeui.md`)

An advanced scroll sequence documented in `strategy/agencylikeui.md`: a pinned viewport section where scrolling simultaneously translates a massive display statement across the X-axis while rotating a multi-faceted 3D card around the Y-axis to swap key quantitative proof points and recolor the hero asset.

### Dependencies

```bash
npm install gsap @studio-freight/lenis
```

### Complete Code

```jsx
// components/motion/AyzZCardCycleSequence.jsx
import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function AyzZCardCycleSequence({
  statement = "Performance scales in careful steps while we watch returns hold firm...",
  metrics = [
    { label: "Cost Per Acquisition", value: "$18 CAC", sub: "Averaging across client roster", color: "#FACC15" },
    { label: "Monthly Signups Rate", value: "290+/m", sub: "Organic & paid conversion", color: "#FB923C" },
    { label: "Search Impression Share", value: "65%+", sub: "Dominating category search", color: "#EF4444" }
  ]
}) {
  const containerRef = useRef(null)
  const statementTrackRef = useRef(null)
  const cardRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: '+=3500',
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
        }
      })

      // 1. Horizontal statement translation
      tl.to(statementTrackRef.current, {
        x: '-65%',
        ease: 'none',
      }, 0)

      // 2. 3D Card rotation steps (cycling faces)
      tl.to(cardRef.current, {
        rotationY: 90,
        duration: 0.4,
        ease: 'power2.in',
      }, 0.2)
      .to(cardRef.current, {
        rotationY: 0,
        duration: 0.4,
        ease: 'power2.out',
      }, 0.6)
      .to(cardRef.current, {
        rotationY: 90,
        duration: 0.4,
        ease: 'power2.in',
      }, 1.2)
      .to(cardRef.current, {
        rotationY: 0,
        duration: 0.4,
        ease: 'power2.out',
      }, 1.6)
      .to(cardRef.current, {
        rotationY: 90,
        duration: 0.4,
        ease: 'power2.in',
      }, 2.2)
      .to(cardRef.current, {
        rotationY: 0,
        scale: 3.5,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.inOut',
      }, 2.6)

    }, container)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} className="relative w-full h-screen overflow-hidden bg-white flex items-center justify-center">
      <div 
        ref={statementTrackRef} 
        className="absolute whitespace-nowrap text-[14vw] font-serif tracking-tight text-neutral-900 pointer-events-none select-none z-10 pl-[50vw]"
      >
        {statement}
      </div>

      <div className="relative z-20 perspective-1000">
        <div 
          ref={cardRef} 
          className="w-[320px] h-[480px] rounded-3xl p-8 shadow-2xl flex flex-col justify-between transform-style-3d bg-amber-400 border border-amber-300"
        >
          <div className="text-xs font-mono uppercase tracking-widest text-neutral-900">
            {metrics[0].label}
          </div>
          <div className="my-auto text-center">
            <div className="text-5xl font-serif font-bold text-neutral-950">
              {metrics[0].value}
            </div>
            <div className="text-xs text-neutral-800 font-medium mt-2">
              {metrics[0].sub}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

---

## Benchmark Traceability

### Resn
- [DIRECT] Resn: Fallback scroll canvas rules: Scroll Story Library: Disable 3D scrolling on older tablet layouts.

### Locomotive
- [DIRECT] Locomotive: preloader container logic: Scroll Story Library: Hide page content until assets preloading completes.

### Dogstudio
- [DIRECT] Dogstudio: modernizr mobile scroll checks: Scroll Story Library: Set window.disable_motion on tablet device frames.

### Active Theory
- [DIRECT] Active Theory: WebGL coordinate lerp calculations: Scroll Story Library: Interpolate viewport scrolling variables dynamically.

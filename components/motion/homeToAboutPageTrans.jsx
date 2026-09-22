'use client'

import React, { createContext, useCallback, useContext, useMemo, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import gsap from 'gsap'

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`

const fragmentShader = `
  uniform float uProgress;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = p * 2.0 + vec2(13.7, 9.1);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 p = vUv * 3.0;
    float t = uProgress * 3.14;

    vec2 warp = vec2(
      fbm(p + vec2(0.0, t * 0.2)),
      fbm(p + vec2(5.2, 1.3) - vec2(t * 0.15, 0.0))
    );
    float w = fbm(p + 0.9 * warp);

    float waves = sin(vUv.x * 6.0 + t) * 0.03 + sin(vUv.x * 13.0 - t) * 0.012;
    float wipe = vUv.y + (w - 0.5) * 0.3 + waves;

    float coverP = smoothstep(0.0, 0.55, uProgress);
    float clearP = smoothstep(0.45, 1.0, uProgress);
    float frontPos = coverP * 2.2 - 0.35;
    float backPos = clearP * 2.2 - 0.35;
    float covered = smoothstep(wipe - 0.1, wipe + 0.1, frontPos);
    float cleared = smoothstep(wipe - 0.1, wipe + 0.1, backPos);
    float band = covered - cleared;

    float dEdge = min(frontPos - wipe, wipe - backPos);
    float body = smoothstep(0.05, 0.6, dEdge);
    float hide = 1.0 - smoothstep(0.08, 0.18, abs(uProgress - 0.5));
    float alpha = band * mix(0.3, 1.0, max(body, hide));

    float tint = clamp(1.0 - body + (w - 0.5) * 0.4, 0.0, 1.0);
    vec3 color = mix(uColorA, uColorB, tint);
    color += 0.03 * vec3(sin(w * 8.0 + t), sin(w * 8.0 + t + 2.1), sin(w * 8.0 + t + 4.2));

    float frontGlow = 1.0 - smoothstep(0.0, 0.25, abs(frontPos - wipe));
    float backGlow = 1.0 - smoothstep(0.0, 0.25, abs(backPos - wipe));
    color += (frontGlow + backGlow) * 0.12;

    gl_FragColor = vec4(color, alpha);
  }
`

const TransitionContext = createContext(null)

export function useTransition() {
  const ctx = useContext(TransitionContext)
  if (!ctx) {
    throw new Error('useTransition must be used inside <TransitionProvider> or <homeToAboutPageTrans>')
  }
  return ctx
}

function ShaderPlane({ progress, colorA = 'hsl(175, 77%, 26%)', colorB = 'hsl(168, 80%, 78%)' }) {
  const mat = useRef(null)

  const uniforms = useMemo(() => ({
    uProgress: { value: 0 },
    uColorA: { value: new THREE.Color(colorA) },
    uColorB: { value: new THREE.Color(colorB) },
  }), [colorA, colorB])

  useFrame(() => {
    if (mat.current && mat.current.uniforms) {
      mat.current.uniforms.uProgress.value = progress.value
    }
  })

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={mat}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
      />
    </mesh>
  )
}

/**
 * homeToAboutPageTrans (Shader Page Transition Provider)
 * Provides WebGL noise warp transition across page routes.
 */
export function homeToAboutPageTrans({
  children,
  colorA = 'hsl(175, 77%, 26%)',
  colorB = 'hsl(168, 80%, 78%)',
  duration = 2.0,
  swapDelay = 0.9,
  zIndex = 9999,
  onTransitionStart,
  onTransitionComplete,
}) {
  const progress = useRef({ value: 0 })
  const router = useRouter()

  const navigate = useCallback((href) => {
    const v = progress.current.value
    if (v > 0 && v < 0.9) return

    onTransitionStart?.(href)
    gsap.killTweensOf(progress.current)
    progress.current.value = 0

    gsap.to(progress.current, {
      value: 1,
      duration: duration,
      ease: 'none',
      onComplete() {
        progress.current.value = 0
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('transition:done', { detail: { href } }))
        }
        onTransitionComplete?.(href)
      },
    })

    gsap.delayedCall(swapDelay, () => {
      if (router && typeof router.push === 'function') {
        router.push(href)
      } else if (typeof window !== 'undefined') {
        window.location.href = href
      }
    })
  }, [router, duration, swapDelay, onTransitionStart, onTransitionComplete])

  return (
    <TransitionContext.Provider value={{ navigate, progress: progress.current }}>
      {children}
      <Canvas
        style={{ // cos-ignore
          position: 'fixed',
          inset: 0,
          zIndex: zIndex,
          pointerEvents: 'none',
        }}
        onCreated={({ gl }) => {
          if (gl.domElement) {
            gl.domElement.style.pointerEvents = 'none'
          }
        }}
      >
        <ShaderPlane
          progress={progress.current}
          colorA={colorA}
          colorB={colorB}
        />
      </Canvas>
    </TransitionContext.Provider>
  )
}

// Named alias exports for flexible imports
export const TransitionProvider = homeToAboutPageTrans
export const ShaderPageTransition = homeToAboutPageTrans

/**
 * TransitionLink component to replace Next.js <Link> or standard <a>
 */
export function TransitionLink({ href, onClick, children, ...rest }) {
  const { navigate } = useTransition()

  return (
    <a
      href={href}
      {...rest}
      onClick={(e) => {
        e.preventDefault()
        onClick?.(e)
        navigate(href)
      }}
    >
      {children}
    </a>
  )
}

export default homeToAboutPageTrans

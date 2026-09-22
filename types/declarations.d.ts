declare module 'next/navigation' {
  export const useRouter: any
}

declare module '@react-three/fiber' {
  export const Canvas: any
  export const useFrame: any
}

declare module 'gsap' {
  const gsap: any
  export default gsap
}

declare namespace JSX {
  interface IntrinsicElements {
    mesh: any
    planeGeometry: any
    shaderMaterial: any
  }
}

declare namespace React {
  namespace JSX {
    interface IntrinsicElements {
      mesh: any
      planeGeometry: any
      shaderMaterial: any
    }
  }
}

'use client'

import { useEffect } from 'react'

export default function StudioMotion() {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const touchOnly = navigator.maxTouchPoints > 0 && !window.matchMedia('(hover: hover)').matches
    if (touchOnly || reducedMotion.matches) return

    const cursor = document.querySelector<HTMLElement>('[data-studio-cursor]')
    const shell = document.querySelector<HTMLElement>('.studio-shell')
    if (!cursor || !shell) return
    shell.classList.add('has-studio-cursor')

    let frame = 0
    let pointerX = window.innerWidth / 2
    let pointerY = window.innerHeight / 2
    let pointerTarget: Element | null = null
    let magneticTarget: HTMLElement | null = null
    let tiltTarget: HTMLElement | null = null

    const updateCursor = (event: PointerEvent) => {
      pointerX = event.clientX
      pointerY = event.clientY
      pointerTarget = event.target instanceof Element ? event.target : null
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        cursor.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0)`

        const magnetic = pointerTarget?.closest<HTMLElement>('[data-magnetic]') ?? null
        if (magneticTarget && magneticTarget !== magnetic) {
          magneticTarget.classList.remove('is-magnetic')
          magneticTarget.style.removeProperty('--magnetic-x')
          magneticTarget.style.removeProperty('--magnetic-y')
        }
        magneticTarget = magnetic
        if (magnetic) {
          const rect = magnetic.getBoundingClientRect()
          magnetic.classList.add('is-magnetic')
          magnetic.style.setProperty('--magnetic-x', `${(pointerX - rect.left - rect.width / 2) * 0.16}px`)
          magnetic.style.setProperty('--magnetic-y', `${(pointerY - rect.top - rect.height / 2) * 0.2}px`)
        }

        const tilted = pointerTarget?.closest<HTMLElement>('.showcase-image, .studio-mark, .hero-content') ?? null
        if (tiltTarget && tiltTarget !== tilted) {
          tiltTarget.classList.remove('is-tilting')
          tiltTarget.style.removeProperty('--tilt-x')
          tiltTarget.style.removeProperty('--tilt-y')
        }
        tiltTarget = tilted
        if (tilted) {
          const rect = tilted.getBoundingClientRect()
          tilted.classList.add('is-tilting')
          tilted.style.setProperty('--tilt-x', `${((pointerX - rect.left) / rect.width - 0.5) * 7}deg`)
          tilted.style.setProperty('--tilt-y', `${(0.5 - (pointerY - rect.top) / rect.height) * 6}deg`)
        }

        frame = 0
      })
    }

    const activateCursor = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target.closest('a, button, summary, [role="button"]') : null
      cursor.classList.toggle('is-active', Boolean(target))
    }

    const resetEffects = (event: PointerEvent) => {
      const nextTarget = event.relatedTarget instanceof Element ? event.relatedTarget : null
      if (magneticTarget && !magneticTarget.contains(nextTarget)) {
        magneticTarget.classList.remove('is-magnetic')
        magneticTarget.style.removeProperty('--magnetic-x')
        magneticTarget.style.removeProperty('--magnetic-y')
        magneticTarget = null
      }
      if (tiltTarget && !tiltTarget.contains(nextTarget)) {
        tiltTarget.classList.remove('is-tilting')
        tiltTarget.style.removeProperty('--tilt-x')
        tiltTarget.style.removeProperty('--tilt-y')
        tiltTarget = null
      }
    }

    document.addEventListener('pointermove', updateCursor, { passive: true })
    document.addEventListener('pointerover', activateCursor)
    document.addEventListener('pointerout', activateCursor)
    document.addEventListener('pointerout', resetEffects)

    return () => {
      document.removeEventListener('pointermove', updateCursor)
      document.removeEventListener('pointerover', activateCursor)
      document.removeEventListener('pointerout', activateCursor)
      document.removeEventListener('pointerout', resetEffects)
      shell.classList.remove('has-studio-cursor')
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return <div className="studio-cursor" data-studio-cursor aria-hidden="true" />
}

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

    const updateCursor = (event: PointerEvent) => {
      pointerX = event.clientX
      pointerY = event.clientY
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        cursor.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0)`
        frame = 0
      })
    }

    const activateCursor = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target.closest('a, button, summary, [role="button"]') : null
      cursor.classList.toggle('is-active', Boolean(target))
    }

    const moveMagnetic = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-magnetic]') : null
      document.querySelectorAll<HTMLElement>('[data-magnetic].is-magnetic').forEach((button) => {
        if (button !== target) {
          button.classList.remove('is-magnetic')
          button.style.removeProperty('--magnetic-x')
          button.style.removeProperty('--magnetic-y')
        }
      })
      if (!target) return
      const rect = target.getBoundingClientRect()
      const x = (event.clientX - rect.left - rect.width / 2) * 0.16
      const y = (event.clientY - rect.top - rect.height / 2) * 0.2
      target.classList.add('is-magnetic')
      target.style.setProperty('--magnetic-x', `${x}px`)
      target.style.setProperty('--magnetic-y', `${y}px`)
    }

    const resetMagnetic = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-magnetic]') : null
      target?.classList.remove('is-magnetic')
      target?.style.removeProperty('--magnetic-x')
      target?.style.removeProperty('--magnetic-y')
    }

    const moveTilt = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>('.showcase-image, .studio-mark, .hero-content') : null
      document.querySelectorAll<HTMLElement>('.showcase-image.is-tilting, .studio-mark.is-tilting, .hero-content.is-tilting').forEach((panel) => {
        if (panel !== target) {
          panel.classList.remove('is-tilting')
          panel.style.removeProperty('--tilt-x')
          panel.style.removeProperty('--tilt-y')
        }
      })
      if (!target) return
      const rect = target.getBoundingClientRect()
      target.classList.add('is-tilting')
      target.style.setProperty('--tilt-x', `${((event.clientX - rect.left) / rect.width - 0.5) * 7}deg`)
      target.style.setProperty('--tilt-y', `${(0.5 - (event.clientY - rect.top) / rect.height) * 6}deg`)
    }

    const resetTilt = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>('.showcase-image, .studio-mark, .hero-content') : null
      target?.classList.remove('is-tilting')
      target?.style.removeProperty('--tilt-x')
      target?.style.removeProperty('--tilt-y')
    }

    document.addEventListener('pointermove', updateCursor, { passive: true })
    document.addEventListener('pointerover', activateCursor)
    document.addEventListener('pointerout', activateCursor)
    document.addEventListener('pointermove', moveMagnetic, { passive: true })
    document.addEventListener('pointerout', resetMagnetic)
    document.addEventListener('pointermove', moveTilt, { passive: true })
    document.addEventListener('pointerout', resetTilt)

    return () => {
      document.removeEventListener('pointermove', updateCursor)
      document.removeEventListener('pointerover', activateCursor)
      document.removeEventListener('pointerout', activateCursor)
      document.removeEventListener('pointermove', moveMagnetic)
      document.removeEventListener('pointerout', resetMagnetic)
      document.removeEventListener('pointermove', moveTilt)
      document.removeEventListener('pointerout', resetTilt)
      shell.classList.remove('has-studio-cursor')
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return <div className="studio-cursor" data-studio-cursor aria-hidden="true" />
}

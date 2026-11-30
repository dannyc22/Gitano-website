'use client'

import { useEffect, useRef } from 'react'

export default function Artist() {
  const sectionRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const video = videoRef.current
    if (!section || !video) return

    const opening = document.getElementById('inicio')
    const panel = section.firstElementChild
    if (!panel) return
    const shows = document.getElementById('shows')
    let lastExit = -1
    let lastApproach = -1
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    function sync() {
      frame = 0
      if (!section || !video || motion.matches) return
      const bounds = section.getBoundingClientRect()
      const approach = Math.min(1, Math.max(0, 1 - bounds.top / window.innerHeight))
      if (approach !== lastApproach) {
        section.style.setProperty('--crossing', String(approach))
        opening?.style.setProperty('--departure', String(approach))
        lastApproach = approach
      }
      // Use the incoming section's position so the crossfade follows the overlap in both directions.
      const showsTop = shows?.getBoundingClientRect().top ?? bounds.bottom
      const transitionDistance = window.innerHeight * .75
      const remaining = showsTop - (window.innerHeight - transitionDistance)
      const exit = Math.min(1, Math.max(0, 1 - remaining / transitionDistance))
      if (exit !== lastExit) {
        section.style.setProperty('--exit', String(exit))
        shows?.style.setProperty('--entrance', String(exit))
        lastExit = exit
      }
      if (video.seeking || !Number.isFinite(video.duration)) return
      const heroHeight = opening?.offsetHeight || window.innerHeight
      // Map the full scroll journey to the clip, including the crossfade into Shows.
      const travelled = heroHeight - bounds.top
      const distance = Math.max(1, travelled + remaining)
      const progress = Math.min(1, Math.max(0, travelled / distance))
      // Seek to the last visible frame instead of entering the ended state.
      const time = progress * Math.max(0, video.duration - 1 / 24)
      if (Math.abs(video.currentTime - time) > 1 / 48) video.currentTime = time
    }
    function schedule() {
      if (!frame && !motion.matches) frame = requestAnimationFrame(sync)
    }
    function changeMode() {
      if (!video) return
      video.pause()
      video.controls = motion.matches
      if (motion.matches) {
        section?.style.removeProperty('--crossing')
        opening?.style.removeProperty('--departure')
        section?.style.removeProperty('--exit')
        shows?.style.removeProperty('--entrance')
        lastExit = -1
        lastApproach = -1
      }
      schedule()
    }

    changeMode()
    window.addEventListener('scroll', schedule, { passive: true })
    function layout() {
      if (!section || !panel) return
      section.dataset.pinned = String(window.innerWidth > 700 && panel.getBoundingClientRect().height <= window.innerHeight + 1)
      schedule()
    }
    const resize = new ResizeObserver(layout)
    resize.observe(panel)
    if (opening) resize.observe(opening)
    window.addEventListener('resize', layout)
    layout()
    video.addEventListener('loadedmetadata', schedule)
    video.addEventListener('seeked', schedule)
    motion.addEventListener('change', changeMode)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      shows?.style.removeProperty('--entrance')
      window.removeEventListener('resize', layout)
      opening?.style.removeProperty('--departure')
      window.removeEventListener('scroll', schedule)
      video.removeEventListener('loadedmetadata', schedule)
      video.removeEventListener('seeked', schedule)
      motion.removeEventListener('change', changeMode)
    }
  }, [])

  return <section id="about" className="artist" ref={sectionRef} aria-labelledby="artist-title">
    <div className="artist-panel">
      <video ref={videoRef} muted playsInline controls preload="metadata"
        poster="/media/cascade-poster.jpg" aria-label="Secuencia de Gitano en acción">
        <source src="/media/cascade.webm" type="video/webm"/>
        <source src="/media/cascade-scroll.mp4" type="video/mp4"/>
      </video>
      <div className="artist-copy">
        <div className="label">El artista</div>
        <h2 id="artist-title">Git<i>a</i>no.</h2>
        <p>Fusiona el mentalismo y el ilusionismo para diseñar shows personalizados para las marcas más prestigiosas, creando experiencias sorprendentes e inolvidables.</p>
        <p>Como artista y presentador, convierte ideas y conceptos en experiencias memorables, transmitiendo mensajes que conectan con clientes y equipos de trabajo.</p>
        <p>Cada presentación integra asombro, emoción y misterio, junto con creatividad, precisión y una atención impecable al detalle, transformando cada evento en una experiencia única que va más allá del entretenimiento y deja una huella en quienes la viven.</p>
      </div>
    </div>
    <div className="artist-hold" aria-hidden="true"/>
  </section>
}

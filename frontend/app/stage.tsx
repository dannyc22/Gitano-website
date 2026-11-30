'use client'

import Script from 'next/script'
import { useEffect, useRef, useState } from 'react'

type Tween = { kill(): void }
declare global {
  interface Window {
    gsap?: { from(target: Element, vars: Record<string, number | string>): Tween }
  }
}

const source = process.env.NEXT_PUBLIC_HERO_VIDEO
const poster = process.env.NEXT_PUBLIC_HERO_IMAGE || '/media/gitano-home.webp'

export default function Stage() {
  const clip = useRef<HTMLVideoElement>(null)
  const titleTween = useRef<Tween | undefined>(undefined)
  const [ready, setReady] = useState(false)
  const [playing, setPlaying] = useState(false)

  const [failedVideo, setFailedVideo] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const video = clip.current
    const updateMotion = () => {
      if (media.matches) {
        video?.pause()
        titleTween.current?.kill()
        document.getElementById('name')?.removeAttribute('style')
      } else if (video) {
        video.play().catch(() => setPlaying(false))
      }
    }
    updateMotion()
    media.addEventListener('change', updateMotion)
    return () => {
      titleTween.current?.kill()
      media.removeEventListener('change', updateMotion)
    }
  }, [])

  useEffect(() => {
    if (!ready) return
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const tweens: Tween[] = []
    const observer = new IntersectionObserver(entries => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return
        if (!media.matches && window.gsap) {
          tweens.push(window.gsap.from(target, { y: 22, opacity: 0, duration: .7, clearProps: 'all' }))
        }
        observer.unobserve(target)
      })
    })
    document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el))
    const cancel = () => { if (media.matches) { tweens.forEach(t => t.kill()); document.querySelectorAll('[data-reveal]').forEach(el => el.removeAttribute('style')) } }
    media.addEventListener('change', cancel)
    return () => { observer.disconnect(); media.removeEventListener('change', cancel); tweens.forEach(t => t.kill()) }
  }, [ready])

  return <section className="hero" id="inicio" aria-labelledby="name">
    <Script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js" onReady={() => setReady(true)}/>
    <div className="backdrop" aria-hidden="true">
    {poster && <div className="poster" style={{ backgroundImage: `url(${JSON.stringify(poster)})` }}/> }
    {source && !failedVideo && <video poster={poster} ref={clip} src={source} muted loop playsInline preload="metadata"
      onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => { setPlaying(false); setFailedVideo(true) }}/>}
    </div>
    <div className="opening-smoke" aria-hidden="true"/>
    <div className="hero-copy">
      <div className="label"><span className="line"/> Mentailusionista</div>
      <h1 id="name" onAnimationStart={event => {
        if (event.animationName !== 'name-reveal' || !window.gsap) return
        const name = event.currentTarget
        name.style.animation = 'none'
        titleTween.current = window.gsap.from(name, {
          y: 10, rotation: -1, opacity: 0, duration: 1.05,
          ease: 'sine.inOut', clearProps: 'opacity,transform',
        })
      }}>Git<span>a</span>no</h1>
      <p>¿Tu mente decide?<br className="wide"/> Abarcate en esta aventura</p>
      <a className="button" href="#shows">Explorar shows</a>
    </div>
    <div className="hero-foot"><a href="#about" aria-label="Conocer al artista"><span aria-hidden="true">♠　♥　♣　♦</span></a>
      {source && !failedVideo && <button onClick={() => playing ? clip.current?.pause() : clip.current?.play().catch(() => setPlaying(false))}>{playing ? 'Pausar video' : 'Reproducir video'}</button>}
    </div>
  </section>
}

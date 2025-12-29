'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const heroRef = useRef(null)
  const logoRef = useRef(null)
  const section2Ref = useRef(null)

  useEffect(() => {
    setIsLoaded(true)

    const observerOptions = {
      threshold: 0.35,
      rootMargin: '-80px 0px -80px 0px',
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('reveal-hidden')
        }
      })
    }, observerOptions)

    const elements = document.querySelectorAll('.reveal-trigger')
    elements.forEach((el) => {
      el.classList.add('reveal-hidden', 'reveal-text')
      observer.observe(el)
    })

    // Advanced scroll handler for logo animation
    const handleScroll = () => {
      const scrolled = window.scrollY
      setScrollY(scrolled)
      
      if (logoRef.current) {
        const rotation = scrolled * 0.03
        const scale = Math.max(0.3, 1 - scrolled * 0.001)
        const translateY = scrolled * 0.5
        const opacity = Math.max(0, 1 - scrolled * 0.0025)
        
        logoRef.current.style.transform = `translateY(${translateY}px) rotate(${rotation}deg) scale(${scale})`
        logoRef.current.style.opacity = opacity
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      elements.forEach((el) => observer.unobserve(el))
    }
  }, [])

  return (
    <main className="min-h-screen relative overflow-hidden bg-[#0A0A0A]">
      <div className="noise-overlay"></div>

      {/* --- REVOLUTIONARY HERO SECTION --- */}
      <section ref={heroRef} className="relative h-screen w-full flex flex-col overflow-hidden">
        
        {/* Ambient Background */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Gradient orbs */}
          <div className="absolute top-[-20%] left-[10%] w-[600px] h-[600px] bg-lime-base/8 blur-[150px] rounded-full animate-pulse-slow"></div>
          <div className="absolute bottom-[-20%] right-[10%] w-[500px] h-[500px] bg-brown-base/8 blur-[120px] rounded-full"></div>
          {/* Grid overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:80px_80px]"></div>
        </div>

        {/* Navigation */}
        <nav className={`relative z-50 flex justify-between items-center px-6 md:px-12 lg:px-20 py-6 transition-all duration-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-lime-base animate-pulse"></div>
            <span className="font-sans text-[10px] md:text-xs font-medium tracking-[0.25em] uppercase text-white/50">
              Le Petit Producteur
            </span>
          </div>
          <div className="hidden md:flex items-center gap-10">
            <a href="#" className="font-sans text-[11px] font-medium tracking-widest text-white/40 hover:text-white transition-colors duration-300">PLAYLISTS</a>
            <a href="#" className="font-sans text-[11px] font-medium tracking-widest text-white/40 hover:text-white transition-colors duration-300">TARIFS</a>
            <a href="#" className="font-sans text-[11px] font-medium tracking-widest text-white/40 hover:text-white transition-colors duration-300">CONTACT</a>
          </div>
          <button className="md:hidden text-white/40">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="4" y1="8" x2="20" y2="8"/>
              <line x1="4" y1="16" x2="20" y2="16"/>
            </svg>
          </button>
        </nav>

        {/* Hero Main Content - Centered with Logo Behind */}
        <div className="flex-1 flex flex-col items-center justify-center relative px-6 md:px-12 lg:px-20">
          
          {/* Logo - Centered Background Element with Scroll Animation */}
          <div 
            ref={logoRef} 
            className={`absolute inset-0 flex items-center justify-center pointer-events-none will-change-transform transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
          >
            <div className="relative w-[50vw] h-[50vw] max-w-[500px] max-h-[500px] md:w-[35vw] md:h-[35vw]">
              {/* Glow */}
              <div className="absolute inset-0 bg-lime-base/10 blur-[100px] rounded-full scale-110"></div>
              
              {/* Orbit rings */}
              <div className="absolute inset-[-30px] border border-white/[0.03] rounded-full animate-spin-slow"></div>
              <div className="absolute inset-[-60px] border border-white/[0.02] rounded-full animate-spin-slower"></div>
              
              {/* Logo Image */}
              <Image
                src="/images/lynx-lime.png"
                alt="Le Petit Producteur - Lynx"
                fill
                className="object-contain drop-shadow-[0_0_60px_rgba(159,216,95,0.2)] opacity-40"
                priority
              />
            </div>
          </div>

          {/* Typography - Centered Over Logo */}
          <div className="relative z-10 text-center max-w-5xl">
            
            {/* Main Title */}
            <h1 className="font-sans text-[13vw] md:text-[10vw] lg:text-[8vw] font-black tracking-[-0.05em] text-white leading-[0.85] mb-6">
              <span className="block overflow-hidden">
                <span className={`block transition-all duration-1000 delay-200 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
                  MUSIQUE
                </span>
              </span>
              <span className="block overflow-hidden">
                <span className={`block text-lime-base transition-all duration-1000 delay-400 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
                  LIBRE
                </span>
              </span>
              <span className="block overflow-hidden">
                <span className={`block text-white/15 transition-all duration-1000 delay-600 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
                  DE DROITS
                </span>
              </span>
            </h1>

            {/* Description */}
            <p className={`font-sans text-sm md:text-base text-white/40 max-w-md mx-auto leading-relaxed mb-8 transition-all duration-1000 delay-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              Des playlists prêtes à l'emploi pour les commerçants. Musique originale, sans droits SACEM, diffusion illimitée.
            </p>

            {/* CTA */}
            <div className={`transition-all duration-1000 delay-800 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <button className="group px-8 py-4 bg-lime-base text-[#0A0A0A] text-sm font-semibold tracking-wider rounded-full hover:bg-lime-light transition-all duration-300 flex items-center gap-3 mx-auto">
                <span>DÉCOUVRIR</span>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="transform group-hover:translate-x-1 transition-transform">
                  <path d="M3 8H13M13 8L8 3M13 8L8 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Now Playing Widget - Fixed Bottom Right */}
        <div className={`absolute bottom-8 right-6 md:right-12 lg:right-20 z-40 transition-all duration-1000 delay-900 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="now-playing-widget bg-white/[0.04] backdrop-blur-2xl border border-white/10 rounded-2xl p-4 md:p-5 w-[280px] md:w-[320px] hover:border-lime-base/30 transition-all duration-500 group cursor-pointer">
            
            {/* Widget Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className={`w-1.5 h-1.5 rounded-full ${isPlaying ? 'bg-lime-base animate-pulse' : 'bg-white/30'}`}></div>
                <span className="font-mono text-[9px] tracking-[0.2em] text-white/30 uppercase">Now Playing</span>
              </div>
              <div className="flex items-center gap-0.5">
                {[...Array(4)].map((_, i) => (
                  <div 
                    key={i} 
                    className={`w-[3px] bg-lime-base rounded-full transition-all duration-300 ${isPlaying ? 'animate-soundbar' : 'h-1'}`}
                    style={{ animationDelay: `${i * 0.15}s`, height: isPlaying ? undefined : '4px' }}
                  ></div>
                ))}
              </div>
            </div>

            {/* Track Info */}
            <div className="flex gap-3 items-center">
              {/* Album Art */}
              <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-gradient-to-br from-brown-base/40 to-lime-base/20 flex-shrink-0">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-5 h-5 rounded-full bg-white/10 border border-white/20"></div>
                </div>
                <div className={`absolute inset-0 bg-[conic-gradient(from_0deg,transparent,rgba(255,255,255,0.15),transparent)] ${isPlaying ? 'animate-spin-slow' : ''}`}></div>
              </div>
              
              {/* Info */}
              <div className="flex-1 min-w-0">
                <h4 className="font-sans text-sm font-medium text-white truncate">Cocktail Hour</h4>
                <p className="font-sans text-[11px] text-white/40 truncate">Deep House & Lounge</p>
              </div>

              {/* Play Button */}
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:scale-105 transition-transform flex-shrink-0"
              >
                {isPlaying ? (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="#0A0A0A">
                    <rect x="6" y="4" width="4" height="16"/>
                    <rect x="14" y="4" width="4" height="16"/>
                  </svg>
                ) : (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="#0A0A0A">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                )}
              </button>
            </div>

            {/* Progress */}
            <div className="mt-4">
              <div className="h-0.5 bg-white/10 rounded-full overflow-hidden">
                <div className={`h-full bg-lime-base rounded-full ${isPlaying ? 'animate-progress' : 'w-1/3'}`}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator - Left Side */}
        <div className={`absolute bottom-8 left-6 md:left-12 lg:left-20 flex items-center gap-3 transition-all duration-1000 delay-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
          <div className="w-6 h-10 border border-white/20 rounded-full flex justify-center items-start pt-2">
            <div className="w-1 h-2 bg-white/40 rounded-full animate-scroll-indicator"></div>
          </div>
          <span className="font-mono text-[9px] text-white/20 tracking-widest uppercase">Scroll</span>
        </div>

        {/* Bottom Stats - Center */}
        <div className={`hidden lg:flex absolute bottom-8 left-1/2 -translate-x-1/2 gap-16 transition-all duration-1000 delay-900 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
          <div className="text-center">
            <span className="block font-sans text-2xl font-bold text-white/80">∞</span>
            <span className="font-mono text-[9px] text-white/30 tracking-widest uppercase">Diffusion</span>
          </div>
          <div className="w-px h-10 bg-white/10"></div>
          <div className="text-center">
            <span className="block font-sans text-2xl font-bold text-lime-base">0€</span>
            <span className="font-mono text-[9px] text-white/30 tracking-widest uppercase">Droits SACEM</span>
          </div>
        </div>
      </section>


      {/* --- SECTION 2: THE PROMISE (Dark Mode Transition) --- */}
      <section ref={section2Ref} className="relative py-32 bg-[#1A1816] text-[#EFECE6] rounded-t-[3rem] -mt-20 z-30 shadow-[0_-20px_60px_rgba(0,0,0,0.2)]">
        
        {/* Content Container */}
        <div className="px-6 md:px-12 lg:px-24">
          
          {/* Header Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
            <div className="reveal-trigger">
              <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.1] mb-6">
                Votre musique, <br/>
                <span className="text-lime-base italic">clé en main.</span>
              </h2>
            </div>
            <div className="flex flex-col justify-end space-y-6 reveal-trigger transition-delay-200">
              <p className="font-sans text-lg md:text-xl text-white/70 font-light leading-relaxed max-w-md">
                Des playlists pensées pour les pros. Lancez, diffusez, oubliez. Notre musique tourne toute la journée, sans vous soucier des droits.
              </p>
              <div className="w-full h-px bg-white/10"></div>
              <div className="flex gap-8 text-xs uppercase tracking-widest text-lime-base/80">
                <span>Sans droits</span>
                <span>Prêt à jouer</span>
                <span>Non-stop</span>
              </div>
            </div>
          </div>

          {/* "Player" Interface Mockup - Horizontal Scroll */}
          <div className="relative w-full overflow-hidden reveal-trigger">
            {/* Fake Player Controls */}
            <div className="flex items-center justify-between mb-8 px-2 border-b border-white/10 pb-4">
               <div className="flex gap-4">
                  <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
               </div>
               <div className="font-mono text-xs text-white/30">LPP_PLAYER_V1.0</div>
            </div>

            {/* Playlist Row (Grid feeling) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Card 1: Morning Mood */}
              <div className="group relative aspect-square md:aspect-[4/5] glass-panel-dark rounded-xl overflow-hidden cursor-pointer hover:border-lime-base/30 transition-all duration-500">
                <div className="absolute inset-0 bg-gradient-to-br from-[#8B6F47]/20 to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute inset-0 p-8 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <span className="font-mono text-xs text-lime-base border border-lime-base/20 px-2 py-1 rounded">01</span>
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                       <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl mb-1 text-white group-hover:text-lime-light transition-colors">Matin Calme</h3>
                    <p className="font-sans text-xs text-white/50">Jazz, Soul & Coffee</p>
                  </div>
                </div>
                {/* Vinyl Texture Hint */}
                <div className="absolute inset-0 bg-[url('/images/noise.svg')] opacity-[0.08] mix-blend-overlay pointer-events-none"></div>
              </div>

              {/* Card 2: Cocktail Hour (Active) */}
              <div className="group relative aspect-square md:aspect-[4/5] glass-panel-dark rounded-xl overflow-hidden cursor-pointer border-lime-base/20">
                {/* Abstract Visual */}
                <div className="absolute inset-0">
                  <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-lime-900/40 to-black mix-blend-overlay"></div>
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-lime-500/20 blur-[50px] rounded-full group-hover:scale-150 transition-transform duration-700"></div>
                </div>
                
                <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
                  <div className="flex justify-between items-start">
                    <span className="font-mono text-xs text-lime-base border border-lime-base/20 px-2 py-1 rounded bg-lime-900/20">LIVE</span>
                    <div className="flex gap-1 h-4 items-end">
                       <div className="w-1 bg-lime-base h-2 animate-[bounce_1s_infinite]"></div>
                       <div className="w-1 bg-lime-base h-4 animate-[bounce_1.2s_infinite]"></div>
                       <div className="w-1 bg-lime-base h-3 animate-[bounce_0.8s_infinite]"></div>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl mb-1 text-white">Cocktail Hour</h3>
                    <p className="font-sans text-xs text-white/50">Deep House & Lounge</p>
                  </div>
                </div>
              </div>

              {/* Card 3: Late Night */}
              <div className="group relative aspect-square md:aspect-[4/5] glass-panel-dark rounded-xl overflow-hidden cursor-pointer hover:border-lime-base/30 transition-all duration-500">
                <div className="absolute inset-0 bg-gradient-to-t from-[#2A2A2A] to-transparent"></div>
                <div className="absolute inset-0 p-8 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                     <span className="font-mono text-xs text-white/30 border border-white/10 px-2 py-1 rounded">03</span>
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl mb-1 text-white/70 group-hover:text-white transition-colors">Late Night</h3>
                    <p className="font-sans text-xs text-white/30">Minimal & Textures</p>
                  </div>
                </div>
                 <div className="absolute -right-12 -bottom-12 w-48 h-48 border border-white/5 rounded-full group-hover:scale-110 transition-transform duration-700"></div>
              </div>

            </div>
          </div>

          {/* Footer-like statement */}
          <div className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-end gap-8 reveal-trigger">
            <p className="font-serif text-2xl md:text-3xl text-white/40">
              Branchez. Diffusez. <br/> <span className="text-white">C'est tout.</span>
            </p>
            <div className="flex items-center gap-4">
              <span className="h-px w-12 bg-lime-base/50"></span>
              <span className="font-mono text-xs text-lime-base uppercase">Paris — Bordeaux</span>
            </div>
          </div>

        </div>
      </section>
    </main>
  )
}

import { useEffect, useRef } from "react"

interface CosmicSpectrumProps {
  color?:
    | "original"
    | "blue-pink"
    | "blue-orange"
    | "sunset"
    | "purple"
    | "monochrome"
    | "pink-purple"
    | "blue-black"
    | "beige-black"
  blur?: boolean
}

export function CosmicSpectrum({ color = "original", blur = false }: CosmicSpectrumProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  const colorThemes = {
    original: ["#340B05", "#0358F7", "#5092C7", "#E1ECFE", "#FFD400", "#FA3D1D", "#FD02F5", "#FFC0FD"],
    "blue-pink": ["#1E3A8A", "#3B82F6", "#A855F7", "#EC4899", "#F472B6", "#F9A8D4", "#FBCFE8", "#FDF2F8"],
    "blue-orange": ["#1E40AF", "#3B82F6", "#60A5FA", "#FFFFFF", "#FED7AA", "#FB923C", "#EA580C", "#9A3412"],
    sunset: ["#FEF3C7", "#FCD34D", "#F59E0B", "#D97706", "#B45309", "#92400E", "#78350F", "#451A03"],
    purple: ["#F3E8FF", "#E9D5FF", "#D8B4FE", "#C084FC", "#A855F7", "#9333EA", "#7C3AED", "#6B21B6"],
    monochrome: ["#1A1A1A", "#404040", "#666666", "#999999", "#CCCCCC", "#E5E5E5", "#F5F5F5", "#FFFFFF"],
    "pink-purple": ["#FDF2F8", "#FCE7F3", "#F9A8D4", "#F472B6", "#EC4899", "#BE185D", "#831843", "#500724"],
    "blue-black": ["#000000", "#0F172A", "#1E293B", "#334155", "#475569", "#64748B", "#94A3B8", "#CBD5E1"],
    "beige-black": ["#FEF3C7", "#F59E0B", "#D97706", "#92400E", "#451A03", "#1C1917", "#0C0A09", "#000000"],
  }

  const darkThemes = ["blue-black", "beige-black", "monochrome"]
  const isDarkTheme = darkThemes.includes(color)

  useEffect(() => {
    // Load external scripts
    const loadScript = (src: string) => {
      return new Promise((resolve, reject) => {
        const script = document.createElement("script")
        script.src = src
        script.onload = resolve
        script.onerror = reject
        document.head.appendChild(script)
      })
    }

    const initializeAnimations = async () => {
      try {
        // Must load main GSAP library FIRST
        await loadScript("https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js");
        
        // Then load plugins in parallel
        await Promise.all([
          loadScript("https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"),
          loadScript("https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/TextPlugin.min.js"),
        ])

        // Wait a bit for scripts to be ready
        setTimeout(() => {
          if (window.gsap && window.ScrollTrigger) {
            window.gsap.registerPlugin(window.ScrollTrigger)
            setupAnimations()
          }
        }, 100)
      } catch (error) {
        console.error("Failed to load GSAP:", error)
      }
    }

    initializeAnimations()
  }, [])

  const setupAnimations = () => {
    const gsap = window.gsap
    const ScrollTrigger = window.ScrollTrigger

    if (!gsap || !ScrollTrigger) return

    // Hero animations
    const heroTl = gsap.timeline({ delay: 0.5 })

    // Title animation
    const titleChars = document.querySelectorAll(".hero-title .char")
    if (titleChars.length > 0) {
      gsap.set(titleChars, { opacity: 0, filter: "blur(8px)", x: -20 })
      heroTl.to(
        titleChars,
        {
          opacity: 1,
          filter: "blur(0px)",
          x: 0,
          duration: 0.8,
          stagger: 0.03,
          ease: "power2.out",
        },
        0,
      )
    }

    // Nav items animation
    const navItems = document.querySelectorAll(".hero-nav-item")
    navItems.forEach((item) => {
      gsap.set(item, { opacity: 0, y: 30, filter: "blur(8px)" })
      heroTl.to(
        item,
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.8,
          ease: "power2.out",
        },
        0.4,
      )
    })

    // Text content animation
    const textElements = document.querySelectorAll(".hero-text")
    textElements.forEach((textEl, index) => {
      gsap.set(textEl, { opacity: 0, y: 50, clipPath: "inset(0 0 100% 0)" })
      heroTl.to(
        textEl,
        {
          opacity: 1,
          y: 0,
          clipPath: "inset(0 0 0% 0)",
          duration: 0.8,
          ease: "power2.out",
        },
        0.8 + index * 0.2,
      )
    })

    // Scroll hint animation
    const scrollHintChars = document.querySelectorAll(".scroll-hint .char")
    if (scrollHintChars.length > 0) {
      gsap.set(scrollHintChars, { opacity: 0, filter: "blur(3px)" })
      gsap.to(scrollHintChars, {
        opacity: 1,
        filter: "blur(0px)",
        duration: 0.6,
        stagger: { each: 0.08, repeat: -1, yoyo: true },
        ease: "sine.inOut",
        delay: 1,
      })
    }

    // Scroll-triggered animations
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".animation-section",
        start: "top bottom",
        end: "bottom bottom",
        scrub: 1,
      },
    })

    const wavelengthLabels = document.querySelectorAll(".wavelength-label")
    const mainTitle = document.querySelector(".main-title")

    gsap.set([...wavelengthLabels, mainTitle], { opacity: 0, y: 30, filter: "blur(8px)" })

    tl.to(".svg-container", { opacity: 1, duration: 0.01 }, 0)
      .to(".text-grid", { opacity: 1, duration: 0.01 }, 0)
      .to(".main-title", { opacity: 1, duration: 0.01 }, 0)
      .to(
        ".svg-container",
        {
          transform: "scaleY(0.05) translateY(-30px)",
          duration: 0.3,
          ease: "power2.out",
        },
        0,
      )
      .to(
        ".svg-container",
        {
          transform: "scaleY(1) translateY(0px)",
          duration: 1.2,
          ease: "power2.out",
        },
        0.3,
      )
      .to(
        ".nav-bottom-left, .nav-bottom-right, .nav-bottom-center",
        {
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
        },
        0.2,
      )
      .to(
        [...wavelengthLabels, mainTitle],
        {
          duration: 0.8,
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          stagger: 0.08,
          ease: "power2.out",
        },
        0.9,
      )
      .to(".level-5", { y: "-25vh", duration: 0.8, ease: "power2.out" }, 0.9)
      .to(".level-4", { y: "-20vh", duration: 0.8, ease: "power2.out" }, 0.9)
      .to(".level-3", { y: "-15vh", duration: 0.8, ease: "power2.out" }, 0.9)
      .to(".level-2", { y: "-10vh", duration: 0.8, ease: "power2.out" }, 0.9)
      .to(".level-1", { y: "-5vh", duration: 0.8, ease: "power2.out" }, 0.9)

    // Refresh on resize
    window.addEventListener("resize", () => ScrollTrigger.refresh())
  }

  const splitText = (text: string, className = "") => {
    return text.split("").map((char, index) => (
      <span key={index} className={`char ${className}`}>
        {char === " " ? "\u00A0" : char}
      </span>
    ))
  }

  const currentColors = colorThemes[color]

  return (
    <div ref={containerRef} style={{ position: 'relative', minHeight: '100vh', overflowX: 'hidden' }}>
      {/* Gradient Overlay */}
      <div
        className="gradient-overlay"
        style={{
          position: 'fixed',
          top: '5rem', left: 0,
          width: '100vw', height: '100vh',
          pointerEvents: 'none',
          zIndex: 5,
          opacity: 0,
          transition: 'opacity 0.6s',
          filter: "blur(60px)"
        }}
      />

      {/* Hero Section */}
      <section style={{ height: '100vh', width: '100%', padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative' }}>
           <h1 className="hero-title" style={{ textAlign: 'center', fontSize: '4.5rem', fontWeight: 'bold', letterSpacing: '-0.05em', transition: 'color 0.3s', color: '#fff' }}>
          {splitText("Cosmos Spectrum")}
        </h1>
      </section>

       <div className="nav-bottom-center scroll-hint" style={{
         position: 'fixed', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
         zIndex: 1000, pointerEvents: 'auto', fontSize: '0.75rem', textTransform: 'uppercase',
         letterSpacing: '0.05em', transition: 'color 0.3s', color: '#fff'
       }}>
            {splitText("Scroll to explore")}
          </div>
      <div style={{ height: '50vh' }} />

      {/* Animation Section */}
      <div className="animation-section" style={{ height: '100vh', position: 'relative' }}>
        <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, height: '100vh', pointerEvents: 'none', zIndex: 10 }}>
          {/* SVG Container */}
          <div
            className="svg-container"
            style={{
              position: 'absolute', bottom: 0, left: 0, right: 0, height: '100vh', opacity: 0, zIndex: 15,
              transformOrigin: "bottom",
              transform: "scaleY(0.05) translateY(100vh)",
              willChange: "transform, opacity, filter",
            }}
          >
            <svg style={{ width: '100%', height: '100%' }} viewBox="0 0 1567 584" preserveAspectRatio="none" fill="none">
              <g clipPath="url(#clip)" filter={blur ? "url(#blur)" : undefined}>
                <path d="M1219 584H1393V184H1219V584Z" fill="url(#grad0)" />
                <path d="M1045 584H1219V104H1045V584Z" fill="url(#grad1)" />
                <path d="M348 584H174L174 184H348L348 584Z" fill="url(#grad2)" />
                <path d="M522 584H348L348 104H522L522 584Z" fill="url(#grad3)" />
                <path d="M697 584H522L522 54H697L697 584Z" fill="url(#grad4)" />
                <path d="M870 584H1045V54H870V584Z" fill="url(#grad5)" />
                <path d="M870 584H697L697 0H870L870 584Z" fill="url(#grad6)" />
                <path d="M174 585H0.000183105L-3.75875e-06 295H174L174 585Z" fill="url(#grad7)" />
                <path d="M1393 584H1567V294H1393V584Z" fill="url(#grad8)" />
              </g>
              <defs>
                <filter
                  id="blur"
                  x="-30"
                  y="-30"
                  width="1627"
                  height="644"
                  filterUnits="userSpaceOnUse"
                  colorInterpolationFilters="sRGB"
                >
                  <feFlood floodOpacity="0" result="BackgroundImageFix" />
                  <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                  <feGaussianBlur stdDeviation="15" result="effect1_foregroundBlur" />
                </filter>
                {Array.from({ length: 9 }, (_, i) => (
                  <linearGradient
                    key={i}
                    id={`grad${i}`}
                    x1="50%"
                    y1="100%"
                    x2="50%"
                    y2="0%"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor={currentColors[0]} />
                    <stop offset="0.182709" stopColor={currentColors[1]} />
                    <stop offset="0.283673" stopColor={currentColors[2]} />
                    <stop offset="0.413484" stopColor={currentColors[3]} />
                    <stop offset="0.586565" stopColor={currentColors[4]} />
                    <stop offset="0.682722" stopColor={currentColors[5]} />
                    <stop offset="0.802892" stopColor={currentColors[6]} />
                    <stop offset="1" stopColor={currentColors[7]} stopOpacity="0" />
                  </linearGradient>
                ))}
                <clipPath id="clip">
                  <rect width="1567" height="584" fill="white" />
                </clipPath>
              </defs>
            </svg>
          </div>

          {/* Main Title */}
          <div
            className="main-title"
            style={{
              position: 'absolute', bottom: '50%', left: '50%', transform: 'translate(-50%, 50%)',
              textAlign: 'center', fontSize: '0.75rem', lineHeight: 1.625, zIndex: 20, opacity: 0,
              transition: 'color 0.3s',
              color: isDarkTheme ? "#ffffff" : "#333"
            }}
          >
            Where Design Becomes Communication
            <br />
            Across the World
          </div>
        </div>
      </div>

      {/* Mobile Styles */}
      <style jsx>{`
        @media (max-width: 768px) {
          .hero-title {
            font-size: 12vw !important;
            margin-top: 2rem !important;
          }
          .hero-content {
            flex-direction: column !important;
            gap: 1.5rem !important;
            margin-top: 2rem !important;
          }
          .hero-text-content {
            flex-direction: column !important;
            gap: 1.5rem !important;
          }
          .hero-text {
            width: 100% !important;
            font-size: 10px !important;
          }
        }
      `}</style>
    </div>
  )
}

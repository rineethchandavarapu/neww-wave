import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

interface NavbarProps {
  activePage?: string
}

export default function Navbar({ activePage }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [navLight, setNavLight] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 50)
      const whiteSections = document.querySelectorAll<HTMLElement>('.site-footer, .cta-section, .wave-strip, .cta-container')
      let light = false
      whiteSections.forEach(section => {
        const rect = section.getBoundingClientRect()
        const navH = navRef.current?.offsetHeight ?? 60
        if (rect.top < navH + 24 && rect.bottom > 24) light = true
      })
      setNavLight(light)
    }
    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMobile = () => {
    setMobileOpen(false)
    document.body.style.overflow = 'auto'
  }

  const navClass = ['nav', scrolled ? 'scrolled' : '', navLight ? 'nav-light' : ''].filter(Boolean).join(' ')

  return (
    <>
      <nav ref={navRef} className={navClass}>
        <div className="nav-left">
          <Link to="/" className="logo" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.4rem', marginRight: '1.5rem' }}>
            <img src="/waveai-black_logo-removebg-preview.png" alt="Wave AI Logo" className="logo-black" style={{ height: '38px', display: ((activePage === 'careers' && !scrolled) || navLight) ? 'block' : 'none' }} />
            <img src="/waveai-white_logo-removebg-preview.png" alt="Wave AI Logo" className="logo-white" style={{ height: '38px', display: ((activePage === 'careers' && !scrolled) || navLight) ? 'none' : 'block' }} />
            <p style={{ margin: 0 }}>Wave</p>
          </Link>

          <div className="nav-links">
            <div className="nav-item product-trigger">
              <a href="#">Product</a>
              <div className="arrow-trigger"><span className="arrow"></span></div>
            </div>
            <div className="nav-item company-trigger">
              <a href="#">Company</a>
              <div className="arrow-trigger"><span className="arrow"></span></div>
            </div>
          </div>

          {/* Product Dropdown */}
          <div className="dropdown-menu product-dropdown">
            <Link to="/agent-cortex" className={`dropdown-item${activePage === 'agent' ? ' active' : ''}`}>
              <h4>Agent Cortex</h4>
              <p>Meet our premier enterprise support engine optimized for speed &amp; technical precision.</p>
            </Link>
            <Link to="/insights" className={`dropdown-item${activePage === 'insights' ? ' active' : ''}`}>
              <h4>Insights</h4>
              <p>Insights identify and recommend policy changes to improve performance on your selected metrics.</p>
            </Link>
            <Link to="/voice-experience" className={`dropdown-item${activePage === 'voice' ? ' active' : ''}`}>
              <h4>Voice Experience</h4>
              <p>Emotionally aware agents that keep conversations natural, even with accents or interruptions.</p>
            </Link>
            <Link to="/browser-agent" className={`dropdown-item${activePage === 'browser' ? ' active' : ''}`}>
              <h4>Browser Agent</h4>
              <p>Execute workflows directly inside browser-based systems without APIs.</p>
            </Link>
          </div>

          {/* Company Dropdown */}
          <div className="dropdown-menu company-dropdown">
            <a href="https://ourfirstcode.com" className="dropdown-item" target="_blank" rel="noopener noreferrer">
              <h4>OurFirstCode</h4>
              <p>The innovation powerhouse behind Wave AI and the future of human-like interaction.</p>
            </a>
            <Link to="/careers" className="dropdown-item">
              <h4>Careers</h4>
              <p>Join the team to build the next generation of conversational intelligence.</p>
            </Link>
            <a href="#" className="dropdown-item">
              <h4>News</h4>
              <p>Announcements, updates, customer stories and media kits.</p>
            </a>
            <a href="#" className="dropdown-item">
              <h4>Trust Center</h4>
              <p>Data security and privacy at enterprise scale.</p>
            </a>
          </div>
        </div>

        <div className="nav-right">
          <Link to="/login" className="btn-signin">Sign in</Link>
          <Link to="/demo" className="btn-primary">Request Demo</Link>
        </div>

        <button
          className={`mobile-menu-toggle${mobileOpen ? ' active' : ''}`}
          onClick={() => {
            const next = !mobileOpen
            setMobileOpen(next)
            document.body.style.overflow = next ? 'hidden' : 'auto'
          }}
        >
          <span></span><span></span><span></span>
        </button>
      </nav>

      {/* Mobile Nav */}
      <div className={`mobile-nav${mobileOpen ? ' active' : ''}`}>
        <div className="mobile-nav-content">
          <div className="nav-category">
            <span className="cat-label">PRODUCT</span>
            <div className="cat-links">
              <Link to="/agent-cortex" style={{ '--i': 1 } as React.CSSProperties} onClick={closeMobile}>Agent Cortex</Link>
              <Link to="/insights" style={{ '--i': 2 } as React.CSSProperties} onClick={closeMobile}>Smart Insights</Link>
              <Link to="/voice-experience" style={{ '--i': 3 } as React.CSSProperties} onClick={closeMobile}>Voice Experience</Link>
              <Link to="/browser-agent" style={{ '--i': 4 } as React.CSSProperties} onClick={closeMobile}>Browser Agent</Link>
            </div>
          </div>
          <div className="nav-category">
            <span className="cat-label">COMPANY</span>
            <div className="cat-links">
              <a href="https://ourfirstcode.com" style={{ '--i': 5 } as React.CSSProperties} target="_blank" rel="noopener noreferrer">OurFirstCode</a>
              <a href="#" style={{ '--i': 6 } as React.CSSProperties}>News</a>
              <Link to="/careers" style={{ '--i': 7 } as React.CSSProperties} onClick={closeMobile}>Careers</Link>
              <a href="#" style={{ '--i': 8 } as React.CSSProperties}>Trust Center</a>
            </div>
          </div>
          <div className="menu-divider"></div>
          <div className="menu-footer">
            <Link to="/login" className="mobile-signin" style={{ '--i': 9 } as React.CSSProperties} onClick={closeMobile}>Sign in</Link>
            <Link to="/demo" className="btn-talk-us" onClick={closeMobile}>Request Demo</Link>
          </div>
        </div>
      </div>
    </>
  )
}

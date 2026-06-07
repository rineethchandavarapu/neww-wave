import { useEffect, useMemo, useRef, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useScrollAnimations } from '../hooks/useScrollAnimations'
import { GenerativeArtScene } from '../components/anomalous-matter-hero'
import { FallingPattern } from '../components/falling-pattern'

export default function Voice() {
  useScrollAnimations()
  const [activeCallout, setActiveCallout] = useState<number | null>(null);
  const [isLit, setIsLit] = useState(false);

  // Pre-compute bar data once so both marquee copies are identical
  const waveBars = useMemo(() => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const length = isMobile ? 40 : 130;
    return Array.from({ length }).map((_, i) => ({
      height: Math.random() * 60 + 10,
      delay: Math.random(),
      zone: i <= Math.floor(length * 0.33) ? 0 : i <= Math.floor(length * 0.66) ? 1 : 2,
    }));
  }, []);
  const orbRef = useRef<HTMLDivElement>(null)
  const isSpeakingRef = useRef(false)
  const isPausedRef = useRef(false)

  useEffect(() => {
    document.title = 'Voice Experience - Wave'
    document.body.classList.add('voice-body')
    return () => {
      document.body.classList.remove('voice-body')
      window.speechSynthesis?.cancel()
    }
  }, [])

  const handleOrbClick = () => {
    if (!orbRef.current) return
    const orb = orbRef.current

    if (isSpeakingRef.current) {
      if (isPausedRef.current) {
        window.speechSynthesis?.resume()
        isPausedRef.current = false
        orb.classList.add('orb-active-speaking')
      } else {
        window.speechSynthesis?.pause()
        isPausedRef.current = true
        orb.classList.remove('orb-active-speaking')
      }
      return
    }

    // Clear any stuck queues in the browser just in case
    window.speechSynthesis?.cancel()
    
    isSpeakingRef.current = true
    isPausedRef.current = false
    orb.classList.add('orb-active-speaking')

    const text = "Hey! I'm your AI voice assistant. I can help manage conversations, answer questions, handle voice and chat interactions, and much more. But enough about me I'm here to hang out with you too. Whether you need help, ideas So, what would you like to talk about today?"
    const u = new SpeechSynthesisUtterance(text)

    // Try to find a high-quality female voice that sounds smooth like Alexa
    const voices = window.speechSynthesis.getVoices()
    const alexaLikeVoice = voices.find(v => v.name.includes('Google US English')) || // Best on Chrome
                           voices.find(v => v.name.includes('Samantha')) || // Best on Mac
                           voices.find(v => v.name.includes('Victoria')) || 
                           voices.find(v => v.name.includes('Zira')) || // Best on Windows
                           voices.find(v => v.name.toLowerCase().includes('female'))
    
    if (alexaLikeVoice) {
      u.voice = alexaLikeVoice
    }

    // Alexa has a very balanced, clear, and professional tone. 
    // We bring the pitch back down to normal and slightly slow the rate for clarity.
    u.pitch = 1.0   
    u.rate = 0.95   
    u.volume = 1.0
    
    u.onend = () => { 
      isSpeakingRef.current = false
      isPausedRef.current = false
      orb.classList.remove('orb-active-speaking') 
    }
    u.onerror = () => {
      isSpeakingRef.current = false
      isPausedRef.current = false
      orb.classList.remove('orb-active-speaking')
    }
    window.speechSynthesis?.speak(u)
  }
  return (
    <>
      <Navbar activePage="voice" />
      <main className="voice-page-wrapper">

        {/* ── HERO ── */}
        <section className="voice-hero" style={{ position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0, pointerEvents: 'none', backgroundColor: '#000000' }}>
            <FallingPattern backgroundColor="#000000" color="#ffffff" blurIntensity="1em" density={1} />
          </div>
          <div className="voice-page-badge" style={{ position: 'relative', zIndex: 10 }}>
            <div className="voice-badge-icon">
              <svg width="48" height="48" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="17" cy="17" r="15.5" stroke="#ffffff" strokeWidth="1.5" fill="none" />
                <circle cx="14.5" cy="17" r="5.5" stroke="#ffffff" strokeWidth="1.6" fill="none" />
                <circle cx="19.5" cy="17" r="5.5" stroke="#ffffff" strokeWidth="1.6" fill="none" />
              </svg>
            </div>
            <span className="voice-badge-text" style={{ color: '#ffffff', WebkitTextFillColor: '#ffffff', background: 'none' }}>Voice Experience</span>
          </div>

          <div className="voice-headline-wrap" style={{ position: 'relative', zIndex: 10 }}>
            <h1>Meet your customers with<br />empathy at every turn</h1>
          </div>

          <div className="voice-bottom-strip" style={{ position: 'relative', zIndex: 10 }}>
            <div className="vbs-desc">
              <p>Designed to make every conversation feel natural. Industry‑leading Voice AI allows agents to follow rapid shifts in conversation, sentiment, pitch, and tone detection. This ensures they match the mood of each interaction over 99 languages.</p>
            </div>
            <div className="vbs-mobile-slider">
              <div className="vbs-divider"></div>
              <div className="vbs-feature">
                <div className="vbs-feature-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" />
                  </svg>
                </div>
                <h3>Personalized Voices</h3>
                <p>Tailored to match your unique brand</p>
              </div>
              <div className="vbs-divider"></div>
              <div className="vbs-feature">
                <div className="vbs-feature-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="2" />
                    <path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.49-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14" />
                  </svg>
                </div>
                <h3>Dynamic Interrupts</h3>
                <p>Adapted to a variety of accents and languages</p>
              </div>
              <div className="vbs-divider"></div>
              <div className="vbs-feature">
                <div className="vbs-feature-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <h3>Ultra-low Latency</h3>
                <p>Industry-leading voice response time</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── ORB ── */}
        <section className="voice-active-section" id="orbToggleSection">
          <div ref={orbRef} className="orb-container" id="sentientOrb" onClick={handleOrbClick} style={{ animation: 'masterHueShift 12s linear infinite', zIndex: 10 }}>
            {/* New Generative Art Orb */}
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '600px', height: '600px', zIndex: 10, pointerEvents: 'none' }}>
              <GenerativeArtScene color="#8b5cf6" />
            </div>
          </div>
        </section>

        {/* ── INTEGRATION ── */}
        <section className="voice-integration-section">
          <div className="integration-wrap">
            <h2 className="serif-heading">Integration without<br />compromising user experience</h2>
          </div>
          <div className="integration-grid">
            {/* Card 1: Agentic AI */}
            <div className="int-card card-dune">
              <span className="int-tag" style={{color:'rgba(226,149,120,0.6)'}}>Autonomous Agents</span>
              <h3>Agentic AI in voice</h3>
              <p>Designed to respond dynamically to nuance and rapid conversation shifts with less human monitoring.</p>
              <div className="int-mockup-agentic">
                <div className="connector-line line-calling"></div>
                <div className="connector-line line-done"></div>
                <div className="mock-left">
                  <div className="chat-row">
                    <div className="user-avatar">U</div>
                    <div className="msg-bubble bubble-user">Book me the cheapest flight to SF today.</div>
                  </div>
                  <div className="chat-row row-ai" style={{position:'relative'}}>
                    <div className="msg-bubble bubble-ai">Let me fetch the available options.</div>
                    <div className="ai-orb-sm"></div>
                  </div>
                  <div className="chat-row row-ai">
                    <div className="msg-bubble bubble-ai">This will take about 10 seconds.<br />Anything else I can help you with?</div>
                  </div>
                  <div className="chat-row">
                    <div className="user-avatar">U</div>
                    <div className="msg-bubble bubble-user">What's the weather like in SF?</div>
                  </div>
                  <div className="chat-row row-ai" style={{position:'relative'}}>
                    <div className="msg-bubble bubble-ai">It's sunny in SF today, around 80 degrees.</div>
                    <div className="ai-orb-sm"></div>
                  </div>
                </div>
                <div className="mock-right">
                  <div className="call-model-status status-calling">
                    <div className="spinner-purple"></div>
                    Calling Reasoning Model (10s)
                  </div>
                  <div className="call-model-status status-done">
                    <div className="check-circle-green">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </div>
                    Thinking done
                  </div>
                </div>
              </div>
            </div>
            {/* Card 2: Multilingual */}
            <div className="int-card card-dune">
              <span className="int-tag" style={{color:'rgba(226,149,120,0.6)'}}>Multilingual Support</span>
              <h3>Support 99 languages</h3>
              <p>Speak to anyone, anywhere with natural tone and emotion over 99 languages</p>
              <div className="int-mockup-languages">
                <div className="lang-row row-1">
                  <div className="lang-pill">{"\u4f60\u597d\uff0c\u4eca\u5929\u6211\u80fd\u4e3a\u60a8\u505a\u4e9b\u4ec0\u4e48\uff1f"}</div>
                  <div className="lang-pill">Hi, how can I help you today?</div>
                  <div className="lang-pill">Salut, comment puis-je vous aider ?</div>
                </div>
                <div className="lang-row row-2">
                  <div className="lang-pill">{"\u0c28\u0c2e\u0c38\u0c4d\u0c24\u0c47, \u0c28\u0c47\u0c28\u0c41 \u0c2e\u0c40\u0c15\u0c41 \u0c0e\u0c32\u0c3e \u0c38\u0c39\u0c3e\u0c2f\u0c2a\u0c21\u0c17\u0c32\u0c28\u0c41?"}</div>
                  <div className="lang-pill">{"\uc548\ub155\ud558\uc138\uc694, \uc5b4\ub5bb\uac8c \u3147\uc640\ub4dc\ub9b4\uae4c\uc694?"}</div>
                  <div className="lang-pill">{"\u0928\u092e\u0938\u094d\u0924\u0947, \u092e\u0948\u0902 \u0906\u092a\u0915\u0940 \u0915\u094d\u092f\u093e \u0938\u0939\u093e\u092f\u0924\u093e \u0915\u0930 \u0938\u0915\u0924\u093e \u0939\u0942\u0901?"}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── NATURAL & NUANCED ── */}
        <section className="nuanced-section">
          <div className="nuanced-wrap">
            <h2 className="nuanced-header-main">Natural &amp; nuanced</h2>
            <div className="nuanced-container">
              <span className="nuanced-tag">VOICE EXPERIENCE</span>
              <h3>Strike the right tone</h3>
              <p className="nuanced-desc">An AI voice that understands caller intent and meets it with contextually relevant responses. This includes natural pauses, inflection, and emotional expressions, like laughter.</p>
              <div className="scenario-grid">
                <div className="scenario-card">
                  <div className="sc-user">
                    <div className="sc-label">
                      <div className="sc-avatar"><svg viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg></div>
                      USER
                    </div>
                    <div className="sc-bubble"><span className="sc-tag tag-spanish">Spanish</span> ¡Eso es realmente muy útil, gracias!</div>
                  </div>
                  <div className="sc-ai">
                    <div className="sc-label"><div className="sc-orb"></div> WAVE AGENT</div>
                    <div className="sc-bubble"><span className="sc-tag tag-spanish">Spanish</span> Jaja, me alegro de <span className="highlight-bold">poder</span> ayudarte.</div>
                  </div>
                </div>
                <div className="scenario-card">
                  <div className="sc-user">
                    <div className="sc-label">
                      <div className="sc-avatar"><svg viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg></div>
                      USER
                    </div>
                    <div className="sc-bubble">That's actually pretty helpful, thanks!</div>
                  </div>
                  <div className="sc-ai">
                    <div className="sc-label"><div className="sc-orb"></div> WAVE AGENT</div>
                    <div className="sc-bubble">Haha, <span className="sc-tag tag-laugh">[Laugh]</span> glad I could <span className="highlight-bold">make</span> it easier for you.</div>
                  </div>
                </div>
                <div className="scenario-card">
                  <div className="sc-user">
                    <div className="sc-label">
                      <div className="sc-avatar"><svg viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg></div>
                      USER
                    </div>
                    <div className="sc-bubble"><span className="sc-tag tag-accent">British accent</span> My hotel booking didn't go through!</div>
                  </div>
                  <div className="sc-ai">
                    <div className="sc-label"><div className="sc-orb"></div> WAVE AGENT</div>
                    <div className="sc-bubble"><span className="sc-tag tag-accent">British accent</span> Hi Oliver, don't worry, I got you covered.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── EMOTION AWARE ── */}
        <section className="emotion-aware-section">
          <div className="emotion-wrap">
            <div className="emotion-label-row">
              <div className="emotion-pulse-indicator"></div>
              <span className="emotion-tag">HOW IT WORKS</span>
            </div>
            <h2 className="emotion-heading">Emotion-aware call handling</h2>
            <p className="emotion-desc">Resolve every ticket with high customer satisfaction thanks to agents that can form decision logic and route responses based on emotional signals, like urgency, profanity, and more.</p>
            <div className={`emotion-mockup ${isLit ? 'matter-lit' : ''}`} onClick={() => setIsLit(!isLit)}>
              <div className="emotion-marquee-wrapper">
                {/* marquee-track holds two identical slides → animate -50% for seamless loop */}
                <div className="marquee-track">
                  {[0, 1].map(copy => (
                    <div key={copy} className="marquee-slide" aria-hidden={copy === 1 ? true : undefined}>

                      {/* Wave */}
                      <div className="signal-wave-container">
                        <div className="wave-bars-wrap">
                          {waveBars.map((bar, i) => {
                            const isActive = activeCallout !== null && activeCallout === bar.zone;
                            const isDimmed = activeCallout !== null && activeCallout !== bar.zone;
                            return (
                              <div
                                key={i}
                                className={`wave-bar ${isActive ? 'active-zone' : ''} ${isDimmed ? 'dimmed-zone' : ''}`}
                                style={{ height: bar.height + 'px', animationDelay: bar.delay + 's' }}
                                onMouseEnter={() => copy === 0 ? setActiveCallout(bar.zone) : undefined}
                                onMouseLeave={() => copy === 0 ? setActiveCallout(null) : undefined}
                              />
                            );
                          })}
                        </div>
                        <div className="step-lines">
                          <div className="step-segment seg-1" />
                          <div className="step-segment seg-2" />
                          <div className="step-segment seg-3" />
                          <div className="step-segment seg-4" />
                          <div className="step-segment seg-5" />
                        </div>
                      </div>

                      {/* Transcript */}
                      <div className="emotion-transcript">
                        &hellip;how?&hellip;
                        <span className={`transcript-highlight ${activeCallout === 0 || activeCallout === null ? 'active' : 'dimmed'}`}>I've been on hold </span>
                        <span className={`transcript-highlight ${activeCallout === 1 || activeCallout === null ? 'active' : 'dimmed'}`}>for 30 minutes, </span>
                        <span className={`transcript-highlight ${activeCallout === 2 || activeCallout === null ? 'active' : 'dimmed'}`}>this is ridiculous!&hellip;I want </span>
                        to
                      </div>

                      {/* Callout boxes */}
                      <div className="emotion-callouts">
                        <div className={`callout-item ${activeCallout === 0 ? 'active' : ''}`} onMouseEnter={() => copy === 0 ? setActiveCallout(0) : undefined} onMouseLeave={() => copy === 0 ? setActiveCallout(null) : undefined} onClick={(e) => { e.stopPropagation(); if (copy === 0) setActiveCallout(activeCallout === 0 ? null : 0); }}>
                          <div className="callout-line" />
                          <div className="callout-box">Service delay mentioned</div>
                        </div>
                        <div className={`callout-item ${activeCallout === 1 ? 'active' : ''}`} onMouseEnter={() => copy === 0 ? setActiveCallout(1) : undefined} onMouseLeave={() => copy === 0 ? setActiveCallout(null) : undefined} onClick={(e) => { e.stopPropagation(); if (copy === 0) setActiveCallout(activeCallout === 1 ? null : 1); }}>
                          <div className="callout-line" />
                          <div className="callout-box">Urgency indicator detected</div>
                        </div>
                        <div className={`callout-item ${activeCallout === 2 ? 'active' : ''}`} onMouseEnter={() => copy === 0 ? setActiveCallout(2) : undefined} onMouseLeave={() => copy === 0 ? setActiveCallout(null) : undefined} onClick={(e) => { e.stopPropagation(); if (copy === 0) setActiveCallout(activeCallout === 2 ? null : 2); }}>
                          <div className="callout-line" />
                          <div className="callout-box">Profanity + high emotion</div>
                        </div>
                      </div>

                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* ── CTA SECTION ── */}
        <section className="cta-banner-section">
          <div className="cta-banner-card">
            <span className="cta-badge">GET A PERSONALIZED DEMO</span>
            <h2 className="cta-title">Ready to see the Wave AI agent in action?</h2>
            <p className="cta-subtitle">Start scaling your customer support with powerful AI.</p>
            <div className="cta-actions">
              <a href="/demo" className="btn-pill-light">Talk to us</a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

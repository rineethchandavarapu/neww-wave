import { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { WebGLShader } from '../components/web-gl-shader'
import { GenerativeArtScene } from '../components/anomalous-matter-hero'
import { useScrollAnimations, useCounterAnimation } from '../hooks/useScrollAnimations'
import { AuroraBackground } from '../components/ui/aurora-background'
import ShaderBackground from '../components/shader-background'

function AnimatedCounter({ end, duration = 1000, isPercent = false, formatLocal = false }: { end: number, duration?: number, isPercent?: boolean, formatLocal?: boolean }) {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let startTime: number;
    let animationFrame: number;
    
    const updateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      
      if (progress < duration) {
        setCount(Math.min(end, Math.floor((progress / duration) * end)));
        animationFrame = requestAnimationFrame(updateCount);
      } else {
        setCount(end);
      }
    };
    
    animationFrame = requestAnimationFrame(updateCount);
    
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  const display = formatLocal ? count.toLocaleString() : count;
  return <span>{display}{isPercent ? '%' : ''}</span>;
}

export default function Home() {
  useScrollAnimations()
  useCounterAnimation()



  const [isPlayingVoice, setIsPlayingVoice] = useState(false)
  const [voiceText, setVoiceText] = useState('')
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const timeoutsRef = useRef<number[]>([])

  const handlePlayVoice = () => {
    if (isPlayingVoice) {
      window.speechSynthesis?.cancel()
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current.currentTime = 0
      }
      timeoutsRef.current.forEach(clearTimeout)
      timeoutsRef.current = []
      setVoiceText('')
      setIsPlayingVoice(false)
      return
    }
    setIsPlayingVoice(true)
    
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.volume = 0.15;
      audioRef.current.play().catch(e => console.log('Audio play failed:', e))
    }

    const speak = (text: string) => {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = 1.0;
      u.volume = 1.0;

      const setVoiceAndSpeak = () => {
        const voices = window.speechSynthesis.getVoices();
        const femaleNames = ['zira', 'samantha', 'victoria', 'hazel', 'susan', 'female', 'girl'];
        const bestVoice = voices.find(v => femaleNames.some(name => v.name.toLowerCase().includes(name))) || 
                          voices.find(v => v.name.includes('Google UK English Female')) ||
                          voices.find(v => v.lang.startsWith('en'));
        
        if (bestVoice) {
          u.voice = bestVoice;
          if (femaleNames.some(name => bestVoice.name.toLowerCase().includes(name))) {
            u.pitch = 1.2;
          } else {
            u.pitch = 1.0;
          }
        }
        window.speechSynthesis?.speak(u);
      };

      if (window.speechSynthesis.getVoices().length === 0) {
        window.speechSynthesis.onvoiceschanged = setVoiceAndSpeak;
      } else {
        setVoiceAndSpeak();
      }
    };

    setVoiceText('Oh wow!');
    speak('Oh wow!');
    
    timeoutsRef.current.push(setTimeout(() => {
      setVoiceText('I am talking with you');
      speak('I am talking with you');
    }, 2000))

    timeoutsRef.current.push(setTimeout(() => {
      setVoiceText('I can manage calls');
      speak('I can manage calls');
    }, 4500))

    timeoutsRef.current.push(setTimeout(() => {
      setVoiceText('Followed many things');
      speak('Followed many things');
    }, 7000))

    timeoutsRef.current.push(setTimeout(() => {
      setVoiceText('[Breath]');
      // Skip TTS for a natural pause effect
    }, 9000))

    timeoutsRef.current.push(setTimeout(() => {
      setVoiceText('But now??');
      speak('But now??');
    }, 10500))

    timeoutsRef.current.push(setTimeout(() => {
      setVoiceText('We are talking now');
      speak('We are talking now');
    }, 12500))

    timeoutsRef.current.push(setTimeout(() => {
      setVoiceText('Hehe');
      // Skip TTS for this line
    }, 15000))

    timeoutsRef.current.push(setTimeout(() => {
      setVoiceText('This is awesome');
      speak('This is awesome');
    }, 16500))

    timeoutsRef.current.push(setTimeout(() => {
      setVoiceText('')
      setIsPlayingVoice(false)
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current.currentTime = 0
      }
    }, 19000))
  }

  const [activeStep, setActiveStep] = useState(0)
  const [, setProgress] = useState(0)
  const [timerKey, setTimerKey] = useState(0)



  const [activeInsightStep, setActiveInsightStep] = useState(0)
  const [, setSuggestionProgress] = useState(0)
  const [suggestionTimerKey, setSuggestionTimerKey] = useState(0)
  const [valResolutionRate, setValResolutionRate] = useState(0)

  // Track if the component has mounted to trigger initial CSS transitions
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 50)
    return () => clearTimeout(t)
  }, [])

  const suggestionSteps = [
    {
      title: 'Choose an objective',
      desc: 'Select a metric like resolution rate, escalation rate, or customer satisfaction.'
    },
    {
      title: 'Generate insights',
      desc: 'Nexus analyzes data and offers core suggestions to optimize operations.'
    },
    {
      title: 'Validate at scale',
      desc: 'A/B test recommended updates and monitor performance improvement gains.'
    }
  ]

  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveInsightStep(current => (current + 1) % 3)
    }, 10000)
    return () => clearTimeout(timer)
  }, [activeInsightStep, suggestionTimerKey])

  const handleSuggestionStepClick = (index: number) => {
    setActiveInsightStep(index)
    setSuggestionProgress(0)
    setSuggestionTimerKey(prev => prev + 1)
  }

  useEffect(() => {
    if (activeInsightStep === 2) {
      setValResolutionRate(0)
      const duration = 1500 // 1.5s total animation time
      const startTime = performance.now()
      let animationFrameId: number

      const animate = (now: number) => {
        const elapsed = now - startTime
        const progressFraction = Math.min(elapsed / duration, 1)
        
        // ease out cubic
        const ease = 1 - Math.pow(1 - progressFraction, 3)

        setValResolutionRate(ease * 60)

        if (progressFraction < 1) {
          animationFrameId = requestAnimationFrame(animate)
        } else {
          setValResolutionRate(60)
        }
      }

      animationFrameId = requestAnimationFrame(animate)
      return () => cancelAnimationFrame(animationFrameId)
    }
  }, [activeInsightStep, suggestionTimerKey])



  const steps = [
    {
      title: 'Create the agent',
      desc: 'Ground agents in your brand standards, compliance rules, and workflows so every interaction is consistent and on-policy.'
    },
    {
      title: 'Define policies',
      desc: 'Specify boundaries and guidelines using natural language. Ensure security, compliance, and strict adherence to protocol.'
    },
    {
      title: 'Design the logic',
      desc: 'Map out conversation flows and integrations. Connect to APIs, databases, and third-party services in minutes.'
    },
    {
      title: 'Test and launch',
      desc: 'Run automated simulator tests. Try out different edge cases and deploy with a single click across all channels.'
    },
    {
      title: 'Monitor and improve',
      desc: 'Track performance in real-time. Review transcript analytics, deflection metrics, and continuously train with human-in-the-loop.'
    }
  ]

  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveStep(current => (current + 1) % 5)
    }, 10000)
    return () => clearTimeout(timer)
  }, [activeStep, timerKey])

  const handleStepClick = (index: number) => {
    setActiveStep(index)
    setProgress(0)
    setTimerKey(prev => prev + 1)
  }

  useEffect(() => {
    document.title = 'Wave'
  }, [])

  return (
    <>
      <Navbar />

      {/* Hero */}
      <header className="hero-wrapper">
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0, pointerEvents: 'none' }}>
          <WebGLShader />
        </div>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title animate-fade">
            Enterprise AI that<br />runs itself
          </h1>
          <p className="hero-subtitle animate-fade delay-1">
            The AI that thinks and talks like a human. Handles millions of conversations with zero wait.
          </p>
          <Link to="/browser-agent" className="animate-fade delay-2" style={{ display: 'inline-flex', justifyContent: 'center', alignItems: 'center', gap: '8px', color: '#a3a3a3', fontSize: '0.9rem', marginBottom: '32px', textDecoration: 'none', fontWeight: 500 }}>
            <span style={{ fontSize: '0.8rem', color: '#10b981' }}>●</span> WAVE AI LAUNCHES BROWSER AGENT <span style={{ opacity: 0.5 }}>›</span>
          </Link>
          <div className="hero-actions animate-fade delay-3" style={{ display: 'flex', justifyContent: 'center' }}>
            <Link to="/demo" className="glass-btn">
              Talk to us
            </Link>
          </div>
        </div>
      </header>

      {/* Master Product Section */}
      <section className="master-product-section animate-on-scroll">
        <div className="performance-row">
          <div className="performance-container">
            <div className="perf-left">
              <h2 className="perf-headline">Solve your most complex support issues<br />with AI, up and running in two weeks.</h2>
            </div>
            <div className="perf-right">
              <div className="perf-stat">
                <span className="stat-meta">DEFLECTION RATE</span>
                <div className="stat-value-group">
                  <span className="stat-value counter" data-target="98">0</span><span className="stat-unit">%</span>
                </div>
              </div>
              <div className="perf-stat">
                <span className="stat-meta">SUPPORTED LANGUAGES</span>
                <span className="stat-value counter" data-target="99">0</span>
              </div>
            </div>
          </div>
        </div>

        {/* Complexity Content */}
        <div className="complexity-container">
          <div className="complexity-left">
            <div className="status-badge">
              <span className="status-dot"></span>
              CUSTOM AGENTS
            </div>
            <h2 className="serif-heading">Built to handle complexity</h2>
          </div>

          <div className="complexity-right">
            <div className="feat-col">
              <div className="feat-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <line x1="9" y1="3" x2="9" y2="21" />
                </svg>
              </div>
              <h3>Extremely customizable</h3>
              <p>Fine-tune every nuance to match your business</p>
            </div>
            <div className="feat-col">
              <div className="feat-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
              </div>
              <h3>Auto policy writing</h3>
              <p>Get started with just a transcript</p>
            </div>
            <div className="feat-col">
              <div className="feat-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2v8" /><path d="M12 14v8" />
                  <path d="M4.93 4.93l5.66 5.66" /><path d="M13.41 13.41l5.66 5.66" />
                  <path d="M2 12h8" /><path d="M14 12h8" />
                  <path d="M4.93 19.07l5.66-5.66" /><path d="M13.41 10.59l5.66-5.66" />
                </svg>
              </div>
              <h3>Built-in Copilot</h3>
              <p>AI helps you build your ideal support agent</p>
            </div>
          </div>
        </div>
      </section>

      {/* Canvas Section */}
      <section className="canvas-section animate-on-scroll">
        <div className="canvas-card">
          <div className="canvas-info">
            <div className="canvas-header">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="18" cy="5" r="3" />
                <circle cx="6" cy="12" r="3" />
                <circle cx="18" cy="19" r="3" />
                <line x1="8.5" y1="13.5" x2="15.5" y2="17.5" />
                <line x1="15.5" y1="6.5" x2="8.5" y2="10.5" />
              </svg>
              <h2>Agent Cortex</h2>
            </div>
            <p className="canvas-sub">The fastest way to build, govern, and scale enterprise AI agents.</p>
            <Link to="/agent-cortex" className="btn-canvas">Explore Agent Cortex</Link>

            <div className="canvas-steps">
              {steps.map((step, idx) => {
                const isActive = activeStep === idx
                const isPrevious = idx === (activeStep - 1 + steps.length) % steps.length
                const widthVal = (isActive && mounted) ? 100 : 0
                const fillColor = isActive ? '#ffffff' : (isPrevious ? '#aaaaaa' : 'transparent')

                return (
                  <div
                    key={idx}
                    className={`canvas-step ${isActive ? 'active' : ''}`}
                    onClick={() => handleStepClick(idx)}
                  >
                    <div className="step-progress-bar" style={{ background: isPrevious ? 'transparent' : 'rgba(255, 255, 255, 0.25)' }}>
                      <div
                        className="step-progress-fill"
                        style={{
                          width: '100%',
                            transform: `scaleX(${widthVal / 100})`,
                            transformOrigin: 'left',
                          backgroundColor: fillColor,
                          transition: isActive || isPrevious ? 'transform 10s linear' : 'none'
                        }}
                      ></div>
                    </div>
                    <div className="step-title">
                      {step.title}
                    </div>
                    <div className="step-desc" style={{ display: isActive ? 'block' : 'none' }}>
                      {step.desc}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
          <div className="canvas-visual" style={{
            backgroundImage: `url(${[
              "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2000",
              "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&q=80&w=2000",
              "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&q=80&w=2000",
              "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&q=80&w=2000",
              "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=2000"
            ][activeStep]})`,
            backgroundPosition: '50%',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            borderRadius: '24px',
            border: '1px solid rgba(255,255,255,0.1)',
            margin: '20px',
            overflow: 'hidden'
          }}>
            {activeStep === 0 && (
              <div className="modal-mockup">
                <div className="modal-header">Create new agent</div>
                <div className="modal-tabs">
                  <div className="modal-tab active">Chat</div>
                  <div className="modal-tab">Voice</div>
                  <div className="modal-tab">Multi-modal</div>
                </div>
                <div className="modal-body">
                  <h4>Add training documents</h4>
                  <p>Attach files to give your agent business context</p>
                  <div className="dropzone-mock">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="17 8 12 3 7 8"></polyline>
                      <line x1="12" y1="3" x2="12" y2="15"></line>
                    </svg>
                    <span>Drag files here or click to browse</span>
                  </div>
                  <div className="modal-footer">
                    <span className="btn-modal-cancel">Cancel</span>
                    <button className="btn-modal-create">Create agent</button>
                  </div>
                </div>
              </div>
            )}

            {activeStep === 1 && (
              <div className="policy-editor-mockup">
                <div className="policy-mockup-left">
                  <div className="policy-mockup-header">
                    <div className="agent-avatar-icon" style={{background: 'linear-gradient(135deg, #fff, #ff7e5f, #feb47b)', width: '20px', height: '20px', borderRadius: '50%'}}></div>
                    <div className="agent-title-group">
                      <span className="agent-title-text">Banking AI support agent</span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="agent-icon-lock" style={{color: '#f97316', marginLeft: '6px'}}><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="agent-arrow-down" style={{color: '#666', marginLeft: '6px'}}><polyline points="6 9 12 15 18 9"></polyline></svg>
                    </div>
                  </div>
                  <div className="policy-search-container">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="policy-search-icon"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                    <span className="policy-search-text">Search...</span>
                    <span className="policy-search-key">⌘ K</span>
                  </div>
                  <div className="policy-menu-list">
                    <div className="policy-menu-item active">
                      <span className="menu-item-icon" style={{color: '#fbbf24'}}><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg></span> Policies
                    </div>
                    <div className="policy-menu-item">
                      <span className="menu-item-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="21" y1="10" x2="3" y2="10"></line><line x1="21" y1="6" x2="3" y2="6"></line><line x1="21" y1="14" x2="3" y2="14"></line><line x1="21" y1="18" x2="3" y2="18"></line></svg></span> Data sources
                    </div>
                    <div className="policy-menu-item">
                      <span className="menu-item-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></span> Personalization
                    </div>
                    <div className="policy-menu-item">
                      <span className="menu-item-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg></span> Evaluation
                    </div>
                    <div className="policy-menu-item">
                      <span className="menu-item-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg></span> Advanced
                    </div>
                  </div>
                  <div className="policy-mockup-footer">
                    <div className="footer-row">
                      <span className="footer-dot-green" style={{background: '#0ea5e9', width: '8px', height: '8px', borderRadius: '50%', display: 'inline-block'}}></span>
                      <span className="footer-label">Remaining memory</span>
                      <span className="badge-high" style={{background: 'rgba(16, 185, 129, 0.15)', color: '#34d399', padding: '2px 6px', borderRadius: '4px', fontSize: '10px'}}>High</span>
                    </div>
                    <div className="footer-row">
                      <span className="footer-label"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{marginRight: '6px', verticalAlign: 'middle'}}><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg> Last locked by</span>
                      <span className="badge-system" style={{background: 'rgba(255, 255, 255, 0.1)', color: '#fff', padding: '2px 6px', borderRadius: '4px', fontSize: '10px'}}>Internal system</span>
                    </div>
                  </div>
                </div>

                <div className="policy-mockup-right">
                  <div className="tree-section">
                    <div className="tree-header">
                      <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{marginRight: '6px', verticalAlign: 'middle'}}><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg> Scenarios</span>
                      <span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="18 15 12 9 6 15"></polyline></svg></span>
                    </div>
                    <div className="tree-items">
                      <div className="tree-item active" style={{background: 'rgba(255,255,255,0.1)', borderRadius: '4px'}}>
                        <span><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" style={{color: '#fbbf24', marginRight: '6px', verticalAlign: 'middle'}}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg> New account onboarding</span>
                        <span className="tree-item-more" style={{marginLeft: 'auto'}}>•••</span>
                      </div>
                      <div className="tree-item">
                        <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{marginRight: '6px', verticalAlign: 'middle'}}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg> Loan application support</span>
                      </div>
                      <div className="tree-item drag-node" style={{background: 'rgba(255,255,255,0.15)', borderRadius: '6px', boxShadow: '0 4px 12px rgba(0,0,0,0.2)'}}>
                        <span style={{marginRight: '6px', opacity: 0.5}}>⠿</span>
                        <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{marginRight: '6px', verticalAlign: 'middle'}}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg> Fraud alert handling</span>
                        <span className="new-badge" style={{background: '#3b82f6', color: '#fff', padding: '2px 6px', borderRadius: '4px', fontSize: '10px', marginLeft: 'auto'}}>New!</span>
                      </div>
                      <div className="tree-item">
                        <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{marginRight: '6px', verticalAlign: 'middle'}}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg> Credit card replacement</span>
                      </div>
                    </div>
                  </div>

                  <div className="tree-section">
                    <div className="tree-header">
                      <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{marginRight: '6px', verticalAlign: 'middle'}}><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg> Supporting docs</span>
                      <span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="18 15 12 9 6 15"></polyline></svg></span>
                    </div>
                    <div className="tree-items">
                      <div className="tree-item">
                        <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{marginRight: '6px', verticalAlign: 'middle'}}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg> Compliance guidelines.pdf</span>
                      </div>
                      <div className="tree-item">
                        <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{marginRight: '6px', verticalAlign: 'middle'}}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg> ID verification.csv</span>
                      </div>
                      <div className="tree-item">
                        <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{marginRight: '6px', verticalAlign: 'middle'}}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg> Escalation flowchart.png</span>
                      </div>
                    </div>
                  </div>

                  <div className="tree-section">
                    <div className="tree-header">
                      <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{marginRight: '6px', verticalAlign: 'middle'}}><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg> Brand</span>
                      <span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"></polyline></svg></span>
                    </div>
                  </div>

                  <div className="tree-section">
                    <div className="tree-header">
                      <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{marginRight: '6px', verticalAlign: 'middle'}}><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg> Rules</span>
                      <span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="18 15 12 9 6 15"></polyline></svg></span>
                    </div>
                    <div className="tree-items">
                      <div className="tree-item">
                        <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{marginRight: '6px', verticalAlign: 'middle'}}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg> Verify ID before sharing</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeStep === 2 && (
              <div className="logic-editor-mockup">
                <div className="editor-header" style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 16px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                  <div className="header-left" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div className="agent-avatar-icon" style={{background: 'linear-gradient(135deg, #fff, #ff7e5f, #feb47b)', width: '20px', height: '20px', borderRadius: '50%'}}></div>
                      <span style={{ fontSize: '0.8rem', color: '#fff', fontWeight: 700 }}>Gold AI support agent</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#eab308' }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>
                      <span style={{ fontSize: '0.7rem', fontWeight: 600 }}>Multi-modal</span>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{color: '#666'}}><polyline points="6 9 12 15 18 9"></polyline></svg>
                    </div>
                  </div>
                  <div className="header-right" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#fff', fontSize: '0.7rem', fontWeight: 600 }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                      Draft
                    </div>
                    <button style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#000', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', padding: '4px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 600 }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path></svg>
                      Deploy agent
                      <div style={{ borderLeft: '1px solid rgba(255,255,255,0.2)', paddingLeft: '6px', marginLeft: '2px', display: 'flex', alignItems: 'center' }}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
                      </div>
                    </button>
                    <div style={{ display: 'flex', gap: '12px', color: '#aaa' }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 3 21 3 21 8"></polyline><line x1="4" y1="20" x2="21" y2="3"></line><polyline points="21 16 21 21 16 21"></polyline><line x1="15" y1="15" x2="21" y2="21"></line><line x1="4" y1="4" x2="9" y2="9"></line></svg>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
                    </div>
                  </div>
                </div>

                <div className="editor-body-scroller" style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <h2 style={{ color: '#fff', fontSize: '1.2rem', margin: '0 0 10px', fontWeight: 700 }}>Scenario: New account onboarding</h2>
                  
                  {/* Scenario 1 */}
                  <div className="scenario-block" style={{ borderLeft: '2px solid rgba(255,255,255,0.1)', paddingLeft: '16px', position: 'relative' }}>
                    <div style={{ position: 'absolute', top: '10px', right: '0', display: 'flex', alignItems: 'center', background: '#0ea5e9', borderRadius: '20px', padding: '4px 10px', gap: '6px' }}>
                      <div style={{ width: '16px', height: '16px', background: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                         <span style={{ fontSize: '10px' }}>👨‍💼</span>
                      </div>
                      <span style={{ color: '#fff', fontSize: '0.7rem', fontWeight: 700 }}>Mark Derek</span>
                      <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.7rem' }}>Editing...</span>
                    </div>

                    <div className="scenario-header" style={{ marginBottom: '12px' }}>
                      <span style={{ background: '#3b82f6', border: '3px solid #16191f', width: '14px', height: '14px', borderRadius: '50%', position: 'absolute', left: '-8px', top: '2px' }}></span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(59, 130, 246, 0.15)', padding: '6px 12px', borderRadius: '6px', color: '#fff', fontWeight: 700, fontSize: '0.85rem' }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="3"></circle></svg>
                        Scenario 1: Generic "Account Creation" Inquiry
                      </div>
                    </div>
                    <div className="scenario-content" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      <div className="say-row" style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.1)', padding: '4px 8px', borderRadius: '4px', color: '#fff', fontSize: '0.7rem', fontWeight: 600 }}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                          Say
                        </div>
                        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', fontStyle: 'italic', margin: 0, lineHeight: 1.5 }}>
                          "Welcome to Acme Bank! We're excited to get you started with your new account. May I confirm your full name and date of birth to begin?"
                        </p>
                      </div>
                      <div className="path-row" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: '#fff', paddingLeft: '4px' }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{color: '#fff'}}><polyline points="9 10 4 15 9 20"></polyline><path d="M20 4v7a4 4 0 0 1-4 4H4"></path></svg>
                        Customer provides info 
                        <span style={{ background: '#3b82f6', color: '#fff', padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600 }}>@info_confirmed</span>
                        proceed to 
                        <span style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="3"></circle></svg>
                          Identity Verification
                        </span>
                      </div>
                      <div className="path-row" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: '#fff', paddingLeft: '4px' }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{color: '#fff'}}><polyline points="9 10 4 15 9 20"></polyline><path d="M20 4v7a4 4 0 0 1-4 4H4"></path></svg>
                        Customer refuses 
                        <span style={{ background: '#3b82f6', color: '#fff', padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600 }}>@info_not_provided</span>
                        proceed to 
                        <span style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="3"></circle></svg>
                          Escalation
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Scenario 2 */}
                  <div className="scenario-block" style={{ borderLeft: '2px solid rgba(255,255,255,0.1)', paddingLeft: '16px', position: 'relative' }}>
                    <div className="scenario-header" style={{ marginBottom: '12px' }}>
                      <span style={{ background: '#fff', border: '3px solid #16191f', width: '12px', height: '12px', borderRadius: '50%', position: 'absolute', left: '-7px', top: '2px' }}></span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fff', fontWeight: 700, fontSize: '0.85rem' }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="3"></circle></svg>
                        Scenario 2: Identity Verification
                      </div>
                    </div>
                    <div className="scenario-content" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      <div className="say-row" style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.1)', padding: '4px 8px', borderRadius: '4px', color: '#fff', fontSize: '0.7rem', fontWeight: 600 }}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                          Say
                        </div>
                        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', fontStyle: 'italic', margin: 0, lineHeight: 1.5 }}>
                          "Thank you. Please upload a photo of your government-issued ID, such as a passport or driver's license."
                        </p>
                      </div>
                      <div className="path-row" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: '#fff', paddingLeft: '4px' }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{color: '#fff'}}><polyline points="9 10 4 15 9 20"></polyline><path d="M20 4v7a4 4 0 0 1-4 4H4"></path></svg>
                        Upload is successful: 
                        <span style={{ background: 'rgba(16, 185, 129, 0.2)', color: '#34d399', padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600 }}>verify_identity_check</span>
                        proceed to 
                        <span style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="3"></circle></svg>
                          Compliance Checks
                        </span>
                      </div>
                      <div className="path-row" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: '#fff', paddingLeft: '4px' }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{color: '#fff'}}><polyline points="9 10 4 15 9 20"></polyline><path d="M20 4v7a4 4 0 0 1-4 4H4"></path></svg>
                        Upload fails: retry up to 2 times
                        <span style={{ background: '#3b82f6', color: '#fff', padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600 }}>@info_not_provided</span>
                        if still fails, proceed to 
                        <span style={{ background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.4)', padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="3"></circle></svg>
                          Escalation
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Scenario 3 */}
                  <div className="scenario-block" style={{ borderLeft: '2px solid rgba(255,255,255,0.1)', paddingLeft: '16px', position: 'relative' }}>
                    <div className="scenario-header" style={{ marginBottom: '12px' }}>
                      <span style={{ background: '#fff', border: '3px solid #16191f', width: '12px', height: '12px', borderRadius: '50%', position: 'absolute', left: '-7px', top: '2px' }}></span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fff', fontWeight: 700, fontSize: '0.85rem' }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="3"></circle></svg>
                        Scenario 3: Compliance Checks
                      </div>
                    </div>
                    <div className="scenario-content" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      <div className="say-row" style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.1)', padding: '4px 8px', borderRadius: '4px', color: '#fff', fontSize: '0.7rem', fontWeight: 600 }}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                          Say
                        </div>
                        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', fontStyle: 'italic', margin: 0, lineHeight: 1.5 }}>
                          "We'll now verify your details against our compliance system. This will only take a moment."
                        </p>
                      </div>
                      <div className="path-row" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: '#fff', paddingLeft: '4px' }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{color: '#fff'}}><polyline points="9 10 4 15 9 20"></polyline><path d="M20 4v7a4 4 0 0 1-4 4H4"></path></svg>
                        Pass 
                        <span style={{ background: 'rgba(16, 185, 129, 0.2)', color: '#34d399', padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600 }}>accepted</span>
                        <span style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="3"></circle></svg>
                          Account Confirmation
                        </span>
                      </div>
                      <div className="path-row" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: '#fff', paddingLeft: '4px' }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{color: '#fff'}}><polyline points="9 10 4 15 9 20"></polyline><path d="M20 4v7a4 4 0 0 1-4 4H4"></path></svg>
                        Fail (watchlist or mismatch):
                        <span style={{ background: 'rgba(202, 138, 4, 0.2)', color: '#facc15', padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600 }}>trigger</span>
                        <span style={{ background: 'rgba(202, 138, 4, 0.2)', color: '#facc15', padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600 }}>compliance_flag</span>
                        proceed to 
                        <span style={{ background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.4)', padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="3"></circle></svg>
                          Escalation
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Scenario 4 */}
                  <div className="scenario-block" style={{ borderLeft: '2px solid rgba(255,255,255,0.1)', paddingLeft: '16px', position: 'relative' }}>
                    <div className="scenario-header" style={{ marginBottom: '12px' }}>
                      <span style={{ background: '#fff', border: '3px solid #16191f', width: '12px', height: '12px', borderRadius: '50%', position: 'absolute', left: '-7px', top: '2px' }}></span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'rgba(255,255,255,0.5)', fontWeight: 700, fontSize: '0.85rem' }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="3"></circle></svg>
                        Scenario 4: Account Confirmation
                      </div>
                    </div>
                    <div className="scenario-content" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      <div className="say-row" style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.05)', padding: '4px 8px', borderRadius: '4px', color: 'rgba(255,255,255,0.5)', fontSize: '0.7rem', fontWeight: 600 }}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                          Say
                        </div>
                        <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.8rem', fontStyle: 'italic', margin: 0, lineHeight: 1.5 }}>
                          "Great news! Your account has been successfully created. We've sent your login details to your"
                        </p>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            )}

            {activeStep === 3 && (
              <div className="test-results-mockup">
                <div className="test-header" style={{ padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                  <div className="test-header-left" style={{ gap: '12px' }}>
                    <div className="agent-avatar-icon" style={{background: 'linear-gradient(135deg, #fff, #ff7e5f, #feb47b)', width: '20px', height: '20px', borderRadius: '50%'}}></div>
                    <span className="agent-title-text" style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fff' }}>Gold AI support agent</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#eab308" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{color: '#666'}}><polyline points="6 9 12 15 18 9"></polyline></svg>
                  </div>
                  <div className="test-header-right" style={{ gap: '16px' }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{color: '#fff'}}><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#10b981', fontSize: '0.7rem', fontWeight: 600 }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                      1 hour ago
                    </div>
                    <button style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#000', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', padding: '6px 12px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 600 }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path></svg>
                      <div style={{ borderLeft: '1px solid rgba(255,255,255,0.2)', paddingLeft: '8px', marginLeft: '4px', display: 'flex', alignItems: 'center' }}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
                      </div>
                    </button>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{color: '#aaa'}}><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>
                  </div>
                </div>

                <div className="test-body" style={{ padding: '24px' }}>
                  <h2 className="test-title" style={{ fontSize: '1rem', marginBottom: '24px' }}>Test results</h2>
                  
                  <div className="test-summary-cards" style={{ gap: '16px', marginBottom: '32px' }}>
                    <div className="test-summary-card" style={{ padding: '16px 20px', background: 'rgba(255,255,255,0.06)' }}>
                      <span className="card-label" style={{ fontSize: '0.7rem', color: '#fff', fontWeight: 700, marginBottom: '8px' }}>Pass rate</span>
                      <div className="card-value" style={{ fontSize: '2rem', marginBottom: '8px' }}>
                        <AnimatedCounter end={99} isPercent />
                      </div>
                      <span className="card-subtext" style={{ fontSize: '0.65rem', fontWeight: 700, color: '#fff' }}>Based on 1,250 simulations</span>
                    </div>
                    
                    <div className="test-summary-card" style={{ padding: '16px 20px', background: 'rgba(255,255,255,0.06)' }}>
                      <span className="card-label" style={{ fontSize: '0.7rem', color: '#fff', fontWeight: 700, marginBottom: '8px' }}>Simulations passed</span>
                      <div className="card-value" style={{ fontSize: '2rem', marginBottom: '8px' }}>
                        <AnimatedCounter end={1240} formatLocal />
                      </div>
                      <span className="card-subtext" style={{ fontSize: '0.65rem', fontWeight: 700, color: '#fff' }}>All conditions met</span>
                    </div>
                    
                    <div className="test-summary-card" style={{ padding: '16px 20px', background: 'rgba(255,255,255,0.06)' }}>
                      <span className="card-label" style={{ fontSize: '0.7rem', color: '#fff', fontWeight: 700, marginBottom: '8px' }}>Simulations failed</span>
                      <div className="card-value" style={{ fontSize: '2rem', marginBottom: '8px' }}>
                        <AnimatedCounter end={10} />
                      </div>
                      <span className="card-subtext" style={{ fontSize: '0.65rem', fontWeight: 700, color: '#fff' }}>Failure conditions detected</span>
                    </div>
                  </div>

                  <div style={{ padding: '0 8px' }}>
                    <table className="test-table" style={{ width: '100%', borderCollapse: 'separate', borderSpacing: 0 }}>
                      <thead>
                        <tr style={{ background: 'rgba(255,255,255,0.1)' }}>
                          <th style={{ padding: '12px 16px', fontSize: '0.7rem', color: '#fff', textTransform: 'none', borderBottom: 'none', borderTopLeftRadius: '8px', borderBottomLeftRadius: '8px', fontWeight: 700 }}>Test case</th>
                          <th style={{ padding: '12px 16px', fontSize: '0.7rem', color: '#fff', textTransform: 'none', borderBottom: 'none', fontWeight: 700 }}>Status</th>
                          <th style={{ padding: '12px 16px', fontSize: '0.7rem', color: '#fff', textTransform: 'none', borderBottom: 'none', borderTopRightRadius: '8px', borderBottomRightRadius: '8px', fontWeight: 700 }}>Pass rate</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td style={{ padding: '16px', fontSize: '0.75rem', color: 'rgba(255,255,255,0.8)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>Response Accuracy Test</td>
                          <td style={{ padding: '16px', fontSize: '0.75rem', color: 'rgba(255,255,255,0.8)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }}></span> Passed
                            </span>
                          </td>
                          <td style={{ padding: '16px', fontSize: '0.75rem', color: 'rgba(255,255,255,0.8)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>100%</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '16px', fontSize: '0.75rem', color: 'rgba(255,255,255,0.8)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>User Interaction Simulation</td>
                          <td style={{ padding: '16px', fontSize: '0.75rem', color: 'rgba(255,255,255,0.8)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }}></span> Pased
                            </span>
                          </td>
                          <td style={{ padding: '16px', fontSize: '0.75rem', color: 'rgba(255,255,255,0.8)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>100%</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '16px', fontSize: '0.75rem', color: 'rgba(255,255,255,0.8)', borderBottom: 'none' }}>AI Agent Error Handling Test Case</td>
                          <td style={{ padding: '16px', fontSize: '0.75rem', color: 'rgba(255,255,255,0.8)', borderBottom: 'none' }}>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#eab308' }}></span> Deviated
                            </span>
                          </td>
                          <td style={{ padding: '16px', fontSize: '0.75rem', color: 'rgba(255,255,255,0.8)', borderBottom: 'none' }}>80%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
            {activeStep === 4 && (
              <div className="monitor-mockup" style={{
                background: 'rgba(22, 25, 31, 0.88)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '10px',
                width: '100%',
                maxWidth: '520px',
                height: '480px',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5)',
                overflow: 'hidden'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff', margin: 0 }}>Voice call details</h3>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <div style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981', padding: '4px 10px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line></svg>
                      Happy
                    </div>
                    <div style={{ background: 'rgba(255, 255, 255, 0.1)', color: '#fff', padding: '4px 10px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#ff7e5f' }}></span>
                      Transferred
                    </div>
                  </div>
                </div>

                <div style={{ padding: '20px' }}>
                  <div style={{ marginBottom: '16px' }}>
                    <div style={{ fontSize: '0.85rem', color: '#fff', fontWeight: 700, marginBottom: '4px' }}>Ticket ID: <span style={{ fontWeight: 400, color: 'rgba(255,255,255,0.6)' }}>(call__+1747...)</span></div>
                    <div style={{ fontSize: '0.85rem', color: '#fff', fontWeight: 700 }}>Aug 18, 2025 23:56 <span style={{ fontWeight: 400, color: 'rgba(255,255,255,0.6)' }}>(2m 7s)</span></div>
                  </div>

                  <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '6px', padding: '12px', display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px', border: '1px solid rgba(255,255,255,0.08)' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ color: '#fff', cursor: 'pointer' }}><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>
                    <span style={{ fontSize: '0.75rem', color: '#fff' }}>0:19</span>
                    <div style={{ flex: 1, height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', position: 'relative' }}>
                      <div style={{ position: 'absolute', top: 0, left: 0, height: '100%', width: '15%', background: 'rgba(255,255,255,0.3)', borderRadius: '2px' }}></div>
                      <div style={{ position: 'absolute', top: '-4px', left: '15%', width: '12px', height: '12px', background: '#fff', borderRadius: '50%', boxShadow: '0 2px 4px rgba(0,0,0,0.5)' }}></div>
                    </div>
                    <span style={{ fontSize: '0.75rem', color: '#fff' }}>-1:48</span>
                  </div>

                  <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', padding: '4px', borderRadius: '6px', marginBottom: '24px' }}>
                    <div style={{ flex: 1, background: '#fff', color: '#000', textAlign: 'center', padding: '8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 600 }}>Transcript</div>
                    <div style={{ flex: 1, color: '#fff', textAlign: 'center', padding: '8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 600 }}>Details</div>
                    <div style={{ flex: 1, color: '#fff', textAlign: 'center', padding: '8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 600 }}>Latency</div>
                  </div>

                  <div style={{ border: '1px solid #4ade80', background: 'rgba(74, 222, 128, 0.1)', borderRadius: '6px', padding: '8px 12px', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2"><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="9" y1="20" x2="15" y2="20"></line><line x1="12" y1="4" x2="12" y2="20"></line></svg>
                    <span style={{ color: '#4ade80', fontSize: '0.8rem', fontWeight: 600, fontFamily: 'monospace' }}>Initialization code</span>
                    <span style={{ background: 'rgba(0,0,0,0.3)', color: '#4ade80', padding: '2px 6px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 600 }}>4 logs</span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ alignSelf: 'flex-start', maxWidth: '85%' }}>
                      <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px 16px', borderRadius: '12px', borderBottomLeftRadius: '2px', color: '#fff', fontSize: '0.85rem', fontWeight: 600, lineHeight: 1.4 }}>
                        Hello! You're speaking with Gold AI, your support assistant. How can I assist you today?
                      </div>
                      <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)', marginTop: '4px', fontWeight: 600 }}>2s</div>
                    </div>

                    <div style={{ alignSelf: 'flex-end', maxWidth: '85%' }}>
                      <div style={{ background: '#fff', padding: '12px 16px', borderRadius: '12px', borderBottomRightRadius: '2px', color: '#000', fontSize: '0.85rem', lineHeight: 1.4 }}>
                        Hi, I'd like to know more about what you can do.
                      </div>
                      <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)', marginTop: '4px', textAlign: 'right', fontWeight: 600 }}>4s</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </section>


      {/* Suggestions Section */}
      <section className="suggestions-section animate-on-scroll">
        {/* Header Grid */}
        <div className="suggestions-header-row">
          <div className="suggestions-header-left">
            <div className="status-badge">
              <span className="status-dot"></span>
              SMART SUGGESTIONS
            </div>
            <h2 className="serif-heading">Improve as you go</h2>
          </div>
          <div className="suggestions-features-grid">
            <div className="s-feat-col">
              <div className="feat-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                  <polyline points="17 6 23 6 23 12"></polyline>
                </svg>
              </div>
              <h3>Performance enhancement</h3>
              <p>Designed to help you hit KPIs</p>
            </div>
            <div className="s-feat-col">
              <div className="feat-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2v8" /><path d="M12 14v8" />
                  <path d="M4.93 4.93l5.66 5.66" /><path d="M13.41 13.41l5.66 5.66" />
                  <path d="M2 12h8" /><path d="M14 12h8" />
                  <path d="M4.93 19.07l5.66-5.66" /><path d="M13.41 10.59l5.66-5.66" />
                </svg>
              </div>
              <h3>Custom suggestions</h3>
              <p>Based on your unique business requirements</p>
            </div>
            <div className="s-feat-col">
              <div className="feat-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="20" x2="18" y2="10"></line>
                  <line x1="12" y1="20" x2="12" y2="4"></line>
                  <line x1="6" y1="20" x2="6" y2="14"></line>
                </svg>
              </div>
              <h3>Auto improve</h3>
              <p>Ready-to-implement policy improvements</p>
            </div>
          </div>
        </div>

        {/* Mockup / Steps Container */}
        <div className="canvas-card suggestions-card">
          {/* Visual Container */}
          <div className="canvas-visual suggestions-visual">
            
            {activeInsightStep === 0 && (
              <div className="create-insight-modal">
                <div className="modal-header">
                  <div className="gradient-sphere"></div>
                  <span>Create Insight</span>
                </div>
                <div className="modal-body">
                  <div className="modal-row-two">
                    <div className="modal-input-field">
                      <label>Name</label>
                      <input type="text" disabled placeholder="" />
                    </div>
                    <div className="modal-input-field">
                      <label>Description</label>
                      <input type="text" disabled placeholder="" />
                    </div>
                  </div>
                  <div className="modal-row-two">
                    <div className="modal-input-field">
                      <label>Agent</label>
                      <select disabled defaultValue="all"><option value="all">All agents</option></select>
                    </div>
                    <div className="modal-input-field">
                      <label>Improvement direction</label>
                      <select disabled defaultValue="decrease"><option value="decrease">Decrease</option></select>
                    </div>
                  </div>
                  <div className="modal-input-field" style={{marginTop:'12px'}}>
                    <label>What do you want to know from the insight?</label>
                    <textarea disabled rows={3} placeholder="" />
                  </div>
                  <div className="modal-footer">
                    <span className="btn-modal-cancel">Cancel</span>
                    <button className="btn-modal-create">Create insight</button>
                  </div>
                </div>
              </div>
            )}

            {activeInsightStep === 1 && (
              <div className="insight-stack-custom" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '100%', maxWidth: '320px', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                
                {/* Back Card (Card 3) */}
                <div style={{ width: '85%', backgroundColor: '#111', border: '1px solid rgba(255,255,255,0.08)', borderBottom: 'none', borderRadius: '8px 8px 0 0', padding: '8px 15px', fontSize: '0.65rem', fontWeight: 600, color: '#fff', textAlign: 'left' }}>
                  Insight
                </div>
                
                {/* Middle Card (Card 2) */}
                <div style={{ width: '92.5%', backgroundColor: '#151515', border: '1px solid rgba(255,255,255,0.08)', borderBottom: 'none', borderRadius: '8px 8px 0 0', padding: '8px 15px', fontSize: '0.65rem', fontWeight: 600, color: '#fff', textAlign: 'left', marginTop: '-12px', zIndex: 2 }}>
                  Insight
                </div>
                
                {/* Front Card (Card 1) */}
                <div style={{ width: '100%', backgroundColor: '#1a1a1a', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '1.2rem', textAlign: 'left', marginTop: '-12px', zIndex: 3, boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
                  
                  <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#fff', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.8rem', marginBottom: '1rem', display: 'flex', alignItems: 'center' }}>Insight</div>
                  
                  <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                    <span style={{ background: 'rgba(59,130,246,0.15)', color: '#3b82f6', padding: '0.3rem 0.6rem', borderRadius: '4px', fontSize: '0.65rem', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>
                      Policy modification
                    </span>
                    <span style={{ background: 'rgba(16,185,129,0.15)', color: '#10b981', padding: '0.3rem 0.6rem', borderRadius: '4px', fontSize: '0.65rem', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
                      20% Improvement
                    </span>
                  </div>
                  
                  <h4 style={{ fontSize: '0.9rem', color: '#fff', marginBottom: '0.5rem', lineHeight: 1.3, fontWeight: 600 }}>Add automated reimbursement request support</h4>
                  <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', lineHeight: 1.5 }}>Reduce escalations by enabling AI to address issues directly</p>
                  
                  <div>
                    <h5 style={{ fontSize: '0.8rem', color: '#fff', marginBottom: '0.8rem', fontWeight: 600 }}>Action items</h5>
                    
                    <div style={{ display: 'flex', gap: '0.8rem', marginBottom: '0.6rem', alignItems: 'flex-start' }}>
                      <div style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', width: '20px', height: '20px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', flexShrink: 0, fontWeight: 600 }}>1</div>
                      <p style={{ fontSize: '0.7rem', color: '#e5e5e5', margin: 0, lineHeight: 1.4 }}>Introduce tool for handling standard refunds and credits</p>
                    </div>
                    
                    <div style={{ display: 'flex', gap: '0.8rem', marginBottom: '0.6rem', alignItems: 'flex-start' }}>
                      <div style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', width: '20px', height: '20px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', flexShrink: 0, fontWeight: 600 }}>2</div>
                      <p style={{ fontSize: '0.7rem', color: '#e5e5e5', margin: 0, lineHeight: 1.4 }}>Create guidelines for common reimbursement scenarios</p>
                    </div>
                    
                    <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'flex-start' }}>
                      <div style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', width: '20px', height: '20px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', flexShrink: 0, fontWeight: 600 }}>3</div>
                      <p style={{ fontSize: '0.7rem', color: '#e5e5e5', margin: 0, lineHeight: 1.4 }}>Develop reimbursement flows that gather all necessary information upfront</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeInsightStep === 2 && (
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '90%', maxWidth: '380px', aspectRatio: '1 / 1', backgroundColor: '#1a1a1a', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.08)', boxShadow: '0 20px 40px rgba(0,0,0,0.6)', overflow: 'hidden', zIndex: 10, display: 'flex', flexDirection: 'column' }}>
                {/* Header Toolbar */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.05)', backgroundColor: 'rgba(255,255,255,0.02)' }}>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <div style={{ background: 'rgba(255,255,255,0.05)', padding: '4px 8px', borderRadius: '4px', fontSize: '0.6rem', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      Resolution Rate Improvement (Voice)
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.05)', padding: '4px 8px', borderRadius: '4px', fontSize: '0.6rem', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      Voice
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <div style={{ background: '#fff', color: '#000', padding: '4px 8px', borderRadius: '4px', fontSize: '0.6rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                      + Generate insights
                    </div>
                  </div>
                </div>

                {/* Main Content */}
                <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                    <div>
                      <h3 style={{ fontSize: '0.9rem', color: '#fff', margin: '0 0 8px 0', fontWeight: 600 }}>Resolution Rate Improvement</h3>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                        <span style={{ fontSize: '1.8rem', color: '#fff', fontWeight: 700 }}>{valResolutionRate.toFixed(1)}%</span>
                        <span style={{ fontSize: '0.75rem', color: '#10b981', fontWeight: 600 }}>↗ 14%</span>
                      </div>
                      <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)', marginTop: '4px' }}>1,302 of 2,170 tickets</div>
                    </div>
                    <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.4)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"></polyline></svg>
                      Insight 1 of 28
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
                    </div>
                  </div>

                  {/* Rows */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {/* Row 1 */}
                    <div>
                      <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '8px' }}>
                        <span style={{ background: '#1e3a8a', color: '#60a5fa', padding: '3px 8px', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 600 }}>Policy Modification</span>
                        <span style={{ color: '#fff', fontSize: '0.75rem', fontWeight: 600 }}>Add self-service reservation modification flow</span>
                      </div>
                      <div style={{ height: '12px', background: 'linear-gradient(to right, rgba(255,255,255,0.15), rgba(255,255,255,0.02))', borderRadius: '4px', display: 'flex', overflow: 'hidden' }}>
                        <div style={{ display: 'flex', width: '35%', height: '100%' }}>
                          <div style={{ width: '4px', background: '#69f0ae', marginRight: '2px' }}></div>
                          <div style={{ width: '2px', background: '#69f0ae', marginRight: '1px' }}></div>
                          <div style={{ width: '20px', background: '#69f0ae', marginRight: '2px' }}></div>
                          <div style={{ width: '2px', background: '#69f0ae', marginRight: '1px' }}></div>
                          <div style={{ width: '2px', background: '#69f0ae', marginRight: '4px' }}></div>
                          <div style={{ width: '2px', background: '#69f0ae', marginRight: '1px' }}></div>
                          <div style={{ width: '8px', background: '#69f0ae', marginRight: '3px' }}></div>
                          <div style={{ flex: 1, background: '#69f0ae', marginRight: '2px' }}></div>
                          <div style={{ width: '2px', background: '#69f0ae', marginRight: '1px' }}></div>
                          <div style={{ width: '4px', background: '#69f0ae' }}></div>
                        </div>
                      </div>
                    </div>

                    {/* Row 2 */}
                    <div>
                      <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '8px' }}>
                        <span style={{ background: '#78350f', color: '#fcd34d', padding: '3px 8px', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 600 }}>Knowledge Gap</span>
                        <span style={{ color: '#fff', fontSize: '0.75rem', fontWeight: 600 }}>Add FAQ and handling rules</span>
                      </div>
                      <div style={{ height: '12px', background: 'linear-gradient(to right, rgba(255,255,255,0.15), rgba(255,255,255,0.02))', borderRadius: '4px', display: 'flex', overflow: 'hidden' }}>
                        <div style={{ width: '35%', background: 'transparent' }}></div>
                        <div style={{ display: 'flex', width: '10%', height: '100%' }}>
                          <div style={{ width: '2px', background: '#69f0ae', marginRight: '1px' }}></div>
                          <div style={{ flex: 1, background: '#69f0ae', marginRight: '2px' }}></div>
                          <div style={{ width: '2px', background: '#69f0ae', marginRight: '1px' }}></div>
                          <div style={{ width: '4px', background: '#69f0ae' }}></div>
                        </div>
                      </div>
                    </div>

                    {/* Row 3 */}
                    <div>
                      <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '8px' }}>
                        <span style={{ background: '#1e3a8a', color: '#60a5fa', padding: '3px 8px', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 600 }}>Policy Modification</span>
                        <span style={{ color: '#fff', fontSize: '0.75rem', fontWeight: 600 }}>Add fallback search flow for missing confirmation</span>
                      </div>
                      <div style={{ height: '12px', background: 'linear-gradient(to right, rgba(255,255,255,0.15), rgba(255,255,255,0.02))', borderRadius: '4px', display: 'flex', overflow: 'hidden' }}>
                        <div style={{ width: '45%', background: 'transparent' }}></div>
                        <div style={{ display: 'flex', width: '30%', height: '100%' }}>
                          <div style={{ width: '2px', background: '#69f0ae', marginRight: '1px' }}></div>
                          <div style={{ width: '2px', background: '#69f0ae', marginRight: '2px' }}></div>
                          <div style={{ flex: 1, background: '#69f0ae', marginRight: '2px' }}></div>
                          <div style={{ width: '4px', background: '#69f0ae', marginRight: '1px' }}></div>
                          <div style={{ width: '2px', background: '#69f0ae', marginRight: '2px' }}></div>
                          <div style={{ flex: 2, background: '#69f0ae' }}></div>
                        </div>
                      </div>
                    </div>

                    {/* Row 4 */}
                    <div>
                      <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '8px' }}>
                        <span style={{ background: '#1e3a8a', color: '#60a5fa', padding: '3px 8px', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 600 }}>Policy Modification</span>
                        <span style={{ color: '#fff', fontSize: '0.75rem', fontWeight: 600 }}>Streamline unspecific transfer flow</span>
                      </div>
                      <div style={{ height: '12px', background: 'linear-gradient(to right, rgba(255,255,255,0.15), rgba(255,255,255,0.02))', borderRadius: '4px', display: 'flex', overflow: 'hidden' }}>
                        <div style={{ width: '65%', background: 'transparent' }}></div>
                        <div style={{ display: 'flex', width: '5%', height: '100%' }}>
                          <div style={{ width: '1px', background: '#69f0ae', marginRight: '1px' }}></div>
                          <div style={{ width: '2px', background: '#69f0ae', marginRight: '1px' }}></div>
                          <div style={{ flex: 1, background: '#69f0ae' }}></div>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Info / Interactive Steps Container */}
          <div className="canvas-info suggestions-info">
            <div className="canvas-header">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{color:'#fff'}}>
                <path d="M 12 3 L 14 10 L 21 12 L 14 14 L 12 21 L 10 14 L 3 12 L 10 10 Z" />
              </svg>
              <h2>Core Insights</h2>
            </div>
            <p className="canvas-sub">Your agent will surface patterns and uncover root causes, then offer tips on how to update your policies to improve support performance, based on the success metrics you choose.</p>
            <Link to="/insights" className="btn-canvas">Explore Core Insights</Link>

            <div className="canvas-steps suggestions-steps">
              {suggestionSteps.map((step, idx) => {
                const isActive = activeInsightStep === idx
                const isPrevious = idx === (activeInsightStep - 1 + suggestionSteps.length) % suggestionSteps.length
                const widthVal = (isActive && mounted) ? 100 : 0
                const fillColor = isActive ? '#ffffff' : (isPrevious ? '#aaaaaa' : 'transparent')

                return (
                  <div
                    key={idx}
                    className={`canvas-step ${isActive ? 'active' : ''}`}
                    onClick={() => handleSuggestionStepClick(idx)}
                  >
                    <div className="step-progress-bar" style={{ background: isPrevious ? 'transparent' : 'rgba(255, 255, 255, 0.25)' }}>
                      <div
                        className="step-progress-fill"
                        style={{
                          width: '100%',
                            transform: `scaleX(${widthVal / 100})`,
                            transformOrigin: 'left',
                          backgroundColor: fillColor,
                          transition: isActive || isPrevious ? 'transform 10s linear' : 'none'
                        }}
                      ></div>
                    </div>
                    <div className="step-title">
                      {step.title}
                    </div>
                    <div className="step-desc" style={{ display: isActive ? 'block' : 'none' }}>
                      {step.desc}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Voice Experience Section */}
      <section className="suggestions-section animate-on-scroll" style={{ paddingTop: '80px' }}>
        {/* Header Grid */}
        <div className="suggestions-header-row">
          <div className="suggestions-header-left">
            <div className="status-badge" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
              <span className="status-dot" style={{ backgroundColor: '#ff7b42' }}></span>
              NATURAL VOICE
            </div>
            <h2 className="serif-heading">Engage with empathy</h2>
          </div>
          <div className="suggestions-features-grid">
            <div className="s-feat-col">
              <div className="feat-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2v20" /><path d="M17 5v14" /><path d="M7 5v14" /><path d="M22 10v4" /><path d="M2 10v4" />
                </svg>
              </div>
              <h3>Personalized voices</h3>
              <p>Tailor your agent's voice to match your brand</p>
            </div>
            <div className="s-feat-col">
              <div className="feat-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21.5 2v6h-6M2.13 15.57a9 9 0 1 0 3.84-10.45L2 8" />
                </svg>
              </div>
              <h3>Dynamic interrupts</h3>
              <p>Designed to adapt to a global audience</p>
            </div>
            <div className="s-feat-col">
              <div className="feat-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                </svg>
              </div>
              <h3>Ultra-low latency</h3>
              <p>Industry-leading voice response time</p>
            </div>
          </div>
        </div>

        {/* Mockup Container */}
        <div className="canvas-card suggestions-card">
          {/* Info Container */}
          <div className="canvas-info suggestions-info">
            <div className="canvas-header">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{color:'#fff'}}>
                <circle cx="12" cy="12" r="10" />
                <circle cx="9.5" cy="12" r="3.5" />
                <circle cx="14.5" cy="12" r="3.5" />
              </svg>
              <h2>Voice Experience</h2>
            </div>
            <p className="canvas-sub">Emotionally-aware agents that understand tone, intent, and context. Fluidly handle accents, interruptions, and rapid turns of conversation to ensure every conversation feels natural.</p>
            <div style={{ marginTop: 'auto' }}>
              <Link to="/voice-experience" className="btn-canvas">Explore Voice Experience</Link>
            </div>
          </div>
          
          {/* Visual Container */}
          <div className="voice-visual-container" style={{ flex: '1.8', padding: '16px 16px 16px 0', boxSizing: 'border-box' }}>
            <div style={{ width: '100%', height: '100%', minHeight: '400px', backgroundImage: 'url(https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2000)', backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative', overflow: 'hidden', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)' }}>
            
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0, pointerEvents: 'none' }}>
              <GenerativeArtScene color="#3b82f6" />
            </div>
            
            {voiceText && (
              <div key={voiceText} style={{ 
                position: 'absolute', top: '50%', left: '50%', width: '90%', textAlign: 'center', zIndex: 10, 
                transform: 'translate(-50%, -50%)',
                color: '#fff',
                textShadow: '0 0 20px rgba(255,255,255,0.3)',
                WebkitMaskImage: 'linear-gradient(to right, black 20%, rgba(0,0,0,0.2) 80%, transparent 100%)',
                maskImage: 'linear-gradient(to right, black 20%, rgba(0,0,0,0.2) 80%, transparent 100%)',
                WebkitMaskSize: '200% 100%',
                maskSize: '200% 100%',
                animation: 'smoothBlurReveal 2.2s cubic-bezier(0.1, 0.9, 0.2, 1) forwards' 
              }}>
                <span style={{ fontSize: '1.5rem', fontWeight: 600, letterSpacing: '0.5px', display: 'inline-block' }}>
                  {voiceText}
                </span>
              </div>
            )}

            <div style={{ position: 'absolute', top: '20px', right: '20px', zIndex: 10 }}>
              <div onClick={handlePlayVoice} style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)', padding: '6px 14px', borderRadius: '30px', display: 'flex', alignItems: 'center', gap: '8px', color: '#fff', fontSize: '0.8rem', fontWeight: 600, cursor: isPlayingVoice ? 'default' : 'pointer', opacity: isPlayingVoice ? 0.7 : 1, boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}>
                {isPlayingVoice ? (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="6" y="4" width="4" height="16" />
                    <rect x="14" y="4" width="4" height="16" />
                  </svg>
                ) : (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M5 3l14 9-14 9V3z"/>
                  </svg>
                )}
                {isPlayingVoice ? 'Pause' : 'Play'}
              </div>
            </div>

            {/* Background Audio */}
            <audio ref={audioRef} src="/freesound_community-calm-music-64526.mp3" preload="auto" />
          </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      {/* White theme wrapper for CTA and Footer */}
      <div className="landing-white-footer">
        <section style={{ padding: '100px 4.5%' }}>
          <div className="cta-container">
            <div className="cta-left">
              <div className="cta-badge">
                <span className="cta-dot"></span>
                GET A PERSONALIZED DEMO
              </div>
              <h2 className="cta-title">Ready to see the Wave AI agent in action?</h2>
            </div>
            <div className="cta-right">
              <p className="cta-desc">Wave's AI agents handle complex workflows at scale, from live delivery issues to compliance decisions, while maintaining over 90% resolution accuracy in production.</p>
              <Link to="/demo" className="btn-cta-premium">Talk to us</Link>
            </div>
          </div>
        </section>

        {/* Shader Background Separator Section */}
        <div style={{ width: '100%', boxSizing: 'border-box', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ height: '300px', width: '100%', overflow: 'hidden', position: 'relative' }}>
            <ShaderBackground />
            <div style={{ position: 'absolute', inset: 0, zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
              <h3 style={{ color: '#fff', fontSize: '2.5rem', fontWeight: '500', margin: 0, letterSpacing: '-0.02em' }}>Step into the next era of AI.</h3>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </>
  )
}






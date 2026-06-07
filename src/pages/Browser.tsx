import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useScrollAnimations } from '../hooks/useScrollAnimations'
import { Starfield } from '../components/starfield-1'

export default function Browser() {
  useScrollAnimations()

  const [activeSelfServeStep, setActiveSelfServeStep] = useState(0)
  const [selfServeProgress, setSelfServeProgress] = useState(0)
  const [selfServeTimerKey, setSelfServeTimerKey] = useState(0)

  const selfServeSteps = [
    {
      title: 'The conversation becomes actionable',
      desc: 'The customer explains what they want in natural language. Wave understands the intent and determines the steps required to complete the task.'
    },
    {
      title: 'Execute in a secure cloud browser',
      desc: <>With user approval, Wave temporarily takes control of the cursor inside the website.<br/>Every action is visible, and the user can stop the process at any time.</>
    },
    {
      title: 'Task executed. Control returned',
      desc: 'Once the workflow is finished, Wave hands control back to the user seamlessly.'
    }
  ]

  useEffect(() => {
    setSelfServeProgress(0)
    const duration = 10000 // 10 seconds per step
    const intervalTime = 30 // update every 30ms
    const stepAmount = (intervalTime / duration) * 100

    const timer = setInterval(() => {
      setSelfServeProgress(prev => {
        if (prev >= 100) return 100
        return prev + stepAmount
      })
    }, intervalTime)

    return () => clearInterval(timer)
  }, [activeSelfServeStep, selfServeTimerKey])

  useEffect(() => {
    if (selfServeProgress >= 100) {
      setActiveSelfServeStep(current => (current + 1) % selfServeSteps.length)
    }
  }, [selfServeProgress])

  const handleSelfServeStepClick = (index: number) => {
    setActiveSelfServeStep(index)
    setSelfServeProgress(0)
    setSelfServeTimerKey(prev => prev + 1)
  }

  useEffect(() => {
    document.title = 'Browser Agent - Wave'
    document.body.classList.add('browser-body')
    return () => document.body.classList.remove('browser-body')
  }, [])

  return (
    <>
      <Navbar activePage="browser" />

      {/* Full-page space background */}
      <div className="fixed-space-bg">
        <Starfield 
          starColor="rgba(255, 255, 255, 0.6)" 
          bgColor="#0a0a0a" 
          quantity={600} 
          speed={1.5} 
          mouseAdjust={true} 
        />
      </div>

      <main className="transparent-main">
        {/* Browser Hero */}
        <section className="browser-hero">
          <div className="hero-centered-layout">
            <div className="browser-badge-row" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem', marginBottom: '1.5rem', fontSize: '1.2rem', fontWeight: 600 }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="url(#glowGradient)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="small-browser-icon browser-orbit-logo">
                <defs>
                  <linearGradient id="glowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="100%" stopColor="#6a4cff" />
                  </linearGradient>
                </defs>
                <circle cx="12" cy="12" r="10"></circle>
                <ellipse cx="12" cy="12" rx="10" ry="3" transform="rotate(45 12 12)"></ellipse>
                <ellipse cx="12" cy="12" rx="10" ry="3" transform="rotate(-45 12 12)"></ellipse>
                <circle cx="12" cy="12" r="2" fill="#fff" stroke="none"></circle>
              </svg>
              <div>
                <span className="b-text-white" style={{ color: '#fff' }}>Browser</span> <span className="b-text-orange" style={{ color: '#fff' }}>Agent</span>
              </div>
            </div>
            
            <h1 className="space-heading-large">
              Catch the next wave of digital automation.
            </h1>
            
            
          </div>
        </section>



        {/* Browser Features Grid */}
        <section className="browser-features-section animate-on-scroll">
          <div className="bf-left">
            <p>Execute workflows directly in the browser. Wave logs in like a human agent and completes tasks end-to-end. No APIs required.</p>
          </div>
          <div className="bf-right">
            <div className="bf-card">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5z"></path>
                <path d="M12 17v.01"></path>
              </svg>
              <h4>Executes like a human agent</h4>
              <p>Wave logs in to your systems and completes workflows end-to-end, just like a support rep.</p>
            </div>
            <div className="bf-card">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              <h4>Live in days, not quarters</h4>
              <p>Deploy without integrations or backend work. Start resolving real customer issues in days.</p>
            </div>
            <div className="bf-card">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
              <h4>Enterprise-grade execution</h4>
              <p>Every action is logged, policy-governed, and executed in secure browser sessions.</p>
            </div>
          </div>
        </section>

        {/* Self-Serve Workflow Section */}
        <section className="self-serve-section animate-on-scroll">
          <div className="self-serve-header">
            <div className="ssh-left">
              <div className="ssh-badge"><span className="dot"></span> FROM REQUEST TO EXECUTION</div>
              <h2>A self-serve way to get work done</h2>
              <p>Users initiate tasks directly from a widget inside your product. Wave navigates the interface and completes the workflow step by step.</p>
            </div>
            <div className="ssh-right">
              <a href="#" className="btn-pill-outline">Try the demo</a>
            </div>
          </div>

          <div className="self-serve-card">
            <div className="ssc-left">
              
              {/* Static Header */}
              <div className="ssc-static-header">
                <h3><span className="text-blue">Browser</span> Agent</h3>
                <p>A new kind of chat experience.<br/>Wave doesn't just respond. It acts directly inside your product to complete the task.</p>
              </div>

              {/* Accordion Steps */}
              {selfServeSteps.map((step, index) => (
                <div 
                  key={index} 
                  className={`ssc-item ${activeSelfServeStep === index ? 'active' : ''}`}
                  onClick={() => handleSelfServeStepClick(index)}
                >
                  <div className="ssc-item-border">
                    {activeSelfServeStep === index && (
                      <div className="step-progress-fill" style={{ width: `${selfServeProgress}%` }}></div>
                    )}
                  </div>
                  <h4>{step.title}</h4>
                  {activeSelfServeStep === index && (
                    <p>{step.desc}</p>
                  )}
                </div>
              ))}
            </div>
            <div className="ssc-right">
              <div style={{ position: 'relative', width: '100%' }}>
                <img 
                  src="/self-serve-mockup.png" 
                  alt="Browser agent executing tasks" 
                  className="ssc-mockup" 
                />
                
                {/* Branding Overlays */}
                <div className="mockup-name-cover cover-1">
                  <span style={{ color: '#60a5fa', fontSize: '0.4vw' }}>●</span> Wave
                </div>
                <div className="mockup-name-cover cover-2">
                  <span style={{ color: '#60a5fa', fontSize: '0.4vw' }}>●</span> Wave
                </div>
                
                {activeSelfServeStep === 0 && (
                  <div className="typing-animation-container">
                    <span className="typing-text">npx shadcn@latest add https://21st.dev/r/designali-in/starfield-1</span>
                    <span className="typing-cursor"></span>
                  </div>
                )}
                
                {activeSelfServeStep === 1 && (
                  <div className="working-cursor-container">
                    <svg width="24" height="36" viewBox="0 0 24 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1.38541 2.38541C1.04273 1.4147 2.05278 0.404652 3.0235 0.747333L22.0235 7.45321C23.0805 7.82627 23.2388 9.27857 22.2854 9.85055L14.4716 14.5388C14.1542 14.7292 13.9162 15.0189 13.8055 15.3621L10.7441 24.8543C10.4283 25.8335 9.02701 25.8335 8.71122 24.8543L1.38541 2.38541Z" fill="#111" stroke="#fff" strokeWidth="2" strokeLinejoin="round"/>
                    </svg>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="cta-banner-section">
          <div className="cta-banner-card">
            <span className="cta-badge">GET A PERSONALIZED DEMO</span>
            <h2 className="cta-title">Watch Wave log in, take action, and resolve requests end-to-end</h2>
            <p className="cta-subtitle">Start scaling your customer support with powerful AI.</p>
            <div className="cta-actions">
              <Link to="/demo" className="btn-pill-light">Talk to us</Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

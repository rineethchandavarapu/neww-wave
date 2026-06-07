import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useScrollAnimations } from '../hooks/useScrollAnimations'
import { AuroraBackground } from '../components/ui/aurora-background'
import { BackgroundPaths } from '../components/ui/background-paths'

export default function Agent() {
  useScrollAnimations()
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.title = 'Agent Cortex - Wave'
  }, [])

  function updateProgress(val: number, color: string, el: HTMLElement) {
    const steps = Array.from(document.querySelectorAll<HTMLElement>('.how-step'))
    const activeIndex = steps.indexOf(el)
    steps.forEach((step, idx) => step.classList.toggle('active', idx <= activeIndex))
    setTimeout(() => {
      const fill = document.querySelector<HTMLElement>('.how-progress-fill')
      const visual = document.querySelector<HTMLElement>('.how-visual')
      const isMobile = window.innerWidth <= 992
      if (fill && visual) {
        if (isMobile) {
          const targetHeight = el.offsetTop + el.offsetHeight / 2 - visual.offsetTop
          fill.style.height = targetHeight + 'px'
          fill.style.width = '100%'
        } else {
          fill.style.width = val + '%'
          fill.style.height = '100%'
        }
        fill.style.setProperty('--glow-color', color)
      }
    }, 50)
  }

  return (
    <>
      <Navbar activePage="agent" />
      <main>
        {/* Hero */}
        <section className="canvas-hero" style={{ position: 'relative', overflow: 'hidden', backgroundColor: '#000' }}>
          <BackgroundPaths />
          
          <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
            <div className="canvas-badge animate-on-scroll">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.5" y1="13.5" x2="15.5" y2="17.5" />
              <line x1="15.5" y1="6.5" x2="8.5" y2="10.5" />
            </svg>
            Agent Cortex
          </div>
          <h1 className="canvas-title animate-on-scroll">Solve your biggest support problems without breaking a sweat</h1>
          <div className="canvas-mid animate-on-scroll">
            <div className="canvas-desc">
              <h3>Agent Builder</h3>
              Put the power of 50,000 AI agents to work for your business. Agent Cortex makes it easy to set up,
              customize, and iterate on your ideal agent so you can solve the biggest support problems your customers face.
            </div>
            <div className="canvas-features">
              <div className="c-feat">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{marginBottom:'0.8rem',opacity:0.6}}>
                  <rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/>
                  <line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/>
                  <line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/>
                  <line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="15" x2="23" y2="15"/>
                  <line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="15" x2="4" y2="15"/>
                </svg>
                <h3>Built for complexity</h3><p>Designed to handle your biggest support problems</p>
              </div>
              <div className="c-feat">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{marginBottom:'0.8rem',opacity:0.6}}>
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                </svg>
                <h3>Built for speed</h3><p>Implement complex changes instantly</p>
              </div>
              <div className="c-feat">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{marginBottom:'0.8rem',opacity:0.6}}>
                  <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
                </svg>
                <h3>Built for scale</h3><p>Navigate millions of scenarios with high precision</p>
              </div>
            </div>
          </div>

          {/* Dashboard Mockup */}
          <div className="canvas-mockup animate-on-scroll">
            <div className="mockup-header" style={{height:'38px',borderBottom:'1px solid rgba(255,255,255,0.05)',display:'flex',alignItems:'center',background:'rgba(8,8,8,0.5)'}}>
              <div style={{width:'220px',borderRight:'1px solid rgba(255,255,255,0.05)',height:'100%',display:'flex',alignItems:'center',padding:'0 10px',justifyContent:'space-between'}}>
                <div style={{display:'flex',alignItems:'center',gap:'6px'}}>
                  <div style={{width:'18px',height:'18px',background:'#fff',borderRadius:'4px',display:'flex',alignItems:'center',justifyContent:'center',color:'#000',fontWeight:800,fontSize:'0.65rem'}}>N</div>
                  <span style={{fontSize:'0.75rem',fontWeight:600,opacity:0.9,whiteSpace:'nowrap'}}>Nexus</span>
                </div>
              </div>
              <div style={{flexGrow:1,height:'100%',display:'flex',alignItems:'center',padding:'0 12px',justifyContent:'space-between',overflow:'hidden'}}>
                <div style={{display:'flex',alignItems:'center',gap:'10px'}}>
                  <div style={{width:'16px',height:'16px',borderRadius:'50%',background:'radial-gradient(circle at 30% 30%, #ffae9e, #d4a5ff 60%, #8b5cf6)',flexShrink:0}}></div>
                  <span style={{fontSize:'0.75rem',fontWeight:600,opacity:0.9,whiteSpace:'nowrap'}}>Gold AI support agent</span>
                  <div style={{display:'flex',alignItems:'center',gap:'4px',background:'rgba(255,107,0,0.05)',border:'1px solid rgba(255,107,0,0.1)',padding:'1px 6px',borderRadius:'4px',flexShrink:0}}>
                    <span style={{fontSize:'0.6rem',color:'rgba(255,255,255,0.6)',fontWeight:500}}>Multi-modal</span>
                  </div>
                </div>
                <div style={{display:'flex',alignItems:'center',gap:'12px',flexShrink:0}}>
                  <div style={{display:'flex',alignItems:'center',gap:'4px',opacity:0.4}}>
                    <span style={{fontSize:'0.65rem',fontWeight:500}}>draft</span>
                  </div>
                  <div style={{display:'flex',alignItems:'center',gap:'4px',opacity:0.4}}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="3"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                    <span style={{fontSize:'0.65rem',fontWeight:500,whiteSpace:'nowrap'}}>updated a min ago</span>
                  </div>
                  <button style={{background:'rgba(255,255,255,0.05)',color:'#fff',border:'1px solid rgba(255,255,255,0.1)',padding:'3px 8px',borderRadius:'4px',fontSize:'0.65rem',fontWeight:600,cursor:'pointer',whiteSpace:'nowrap'}}>
                    Deploy agent
                  </button>
                </div>
              </div>
            </div>

            <div className="mockup-body" style={{display:'grid',gridTemplateColumns:'220px 1fr',height:'380px',overflow:'hidden',background:'transparent'}}>
              {/* Sidebar */}
              <div className="mockup-sidebar" style={{background:'rgba(10,10,10,0.3)',borderRight:'1px solid rgba(255,255,255,0.05)',padding:'0.75rem',display:'flex',flexDirection:'column',gap:'1rem'}}>
                <div style={{background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:'4px',padding:'4px 8px',display:'flex',alignItems:'center',justifyContent:'space-between',gap:'6px'}}>
                  <div style={{display:'flex',alignItems:'center',gap:'6px',opacity:0.4}}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                    <span style={{fontSize:'0.65rem'}}>Search...</span>
                  </div>
                  <div style={{fontSize:'0.55rem',opacity:0.2,border:'1px solid currentColor',borderRadius:'2px',padding:'0px 2px'}}>⌘ K</div>
                </div>
                <div style={{display:'flex',flexDirection:'column',gap:'2px'}}>
                  {[{label:'Policies',active:true,icon:'📄'},{label:'Data sources',active:false},{label:'Personalization',active:false},{label:'Evaluation',active:false},{label:'Advanced',active:false}].map(item=>(
                    <div key={item.label} style={{display:'flex',alignItems:'center',gap:'8px',padding:'4px 8px',borderRadius:'4px',background:item.active?'rgba(255,107,0,0.08)':'transparent',border:item.active?'1px solid rgba(255,107,0,0.15)':'none',opacity:item.active?1:0.4}}>
                      <span style={{fontSize:'0.7rem',fontWeight:item.active?500:400,color:item.active?'#ff6b00':'inherit'}}>{item.label}</span>
                    </div>
                  ))}
                </div>
                <div style={{display:'flex',flexDirection:'column',gap:'6px'}}>
                  <div style={{fontSize:'0.6rem',fontWeight:700,letterSpacing:'0.08em',opacity:0.3}}>SCENARIOS</div>
                  {['New account onboarding','Credit card replacement','Loan application support','Fraud alert handling'].map((s,i)=>(
                    <div key={s} style={{display:'flex',alignItems:'center',gap:'8px',padding:'4px 6px',opacity:i===0?0.9:0.3,fontSize:'0.65rem',background:i===0?'rgba(255,255,255,0.03)':'transparent',borderRadius:'4px'}}>{s}</div>
                  ))}
                </div>
                <div style={{display:'flex',flexDirection:'column',gap:'6px',marginTop:'10px'}}>
                  <div style={{fontSize:'0.6rem',fontWeight:700,letterSpacing:'0.08em',opacity:0.3}}>SUPPORTING DOCS</div>
                  {['Compliance guidelines.pdf','ID verification.csv','Escalation flowchart.png'].map(d=>(
                    <div key={d} style={{display:'flex',alignItems:'center',gap:'8px',padding:'4px 6px',opacity:0.3,fontSize:'0.65rem'}}>{d}</div>
                  ))}
                </div>
              </div>

              {/* Main Canvas */}
              <div className="mockup-main" style={{background:'rgba(13,13,13,0.3)',padding:'1.5rem',overflow:'hidden',display:'flex',flexDirection:'column',gap:'2rem'}}>
                <h2 style={{fontSize:'1rem',fontWeight:600,opacity:0.8,margin:0}}>Scenario: New account onboarding</h2>
                {/* Scenario 1 */}
                <div style={{display:'flex',flexDirection:'column',gap:'0.75rem'}}>
                  <h3 style={{fontSize:'0.8rem',fontWeight:700,opacity:0.7,margin:0}}>Scenario 1: "Account Creation" Inquiry</h3>
                  <div style={{marginLeft:'20px',borderLeft:'1px solid rgba(255,255,255,0.04)',paddingLeft:'16px',display:'flex',flexDirection:'column',gap:'1rem'}}>
                    <div style={{display:'flex',alignItems:'flex-start',gap:'12px'}}>
                      <div style={{background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.06)',borderRadius:'4px',padding:'3px 6px',fontSize:'0.55rem',color:'rgba(255,255,255,0.5)',fontWeight:700,flexShrink:0}}>SAY</div>
                      <p style={{margin:0,fontSize:'0.75rem',color:'rgba(255,255,255,0.35)',fontStyle:'italic',lineHeight:1.5}}>"Welcome to Acme Bank! We're excited to get you started. May I confirm your full name and date of birth to begin?"</p>
                    </div>
                    <div style={{display:'flex',alignItems:'center',gap:'6px',fontSize:'0.7rem',opacity:0.7}}>
                      Customer provides info → <span style={{color:'#60a5fa',background:'rgba(59,130,246,0.1)',padding:'1px 5px',borderRadius:'3px',fontSize:'0.6rem',fontWeight:600}}>@info_confirmed</span>
                      <span style={{opacity:0.3}}>→ Identity Verification</span>
                    </div>
                    <div style={{display:'flex',alignItems:'center',gap:'6px',fontSize:'0.7rem',opacity:0.7}}>
                      Customer refuses → <span style={{color:'#60a5fa',background:'rgba(59,130,246,0.1)',padding:'1px 5px',borderRadius:'3px',fontSize:'0.6rem',fontWeight:600}}>@info_not_provided</span>
                      <span style={{opacity:0.3}}>→ Escalation</span>
                    </div>
                  </div>
                </div>
                {/* Scenario 2 */}
                <div style={{display:'flex',flexDirection:'column',gap:'0.75rem'}}>
                  <h3 style={{fontSize:'0.8rem',fontWeight:700,opacity:0.7,margin:0}}>Scenario 2: Identity Verification</h3>
                  <div style={{marginLeft:'20px',borderLeft:'1px solid rgba(255,255,255,0.04)',paddingLeft:'16px',display:'flex',flexDirection:'column',gap:'1rem'}}>
                    <div style={{display:'flex',alignItems:'flex-start',gap:'12px'}}>
                      <div style={{background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.06)',borderRadius:'4px',padding:'3px 6px',fontSize:'0.55rem',color:'rgba(255,255,255,0.5)',fontWeight:700,flexShrink:0}}>SAY</div>
                      <p style={{margin:0,fontSize:'0.75rem',color:'rgba(255,255,255,0.35)',fontStyle:'italic',lineHeight:1.5}}>"Thank you. Please upload a photo of your government-issued ID, such as a passport or driver's license."</p>
                    </div>
                    <div style={{display:'flex',alignItems:'center',gap:'6px',fontSize:'0.7rem',opacity:0.7}}>
                      Upload successful → <span style={{color:'#81c784',background:'rgba(76,175,80,0.1)',padding:'1px 5px',borderRadius:'3px',fontSize:'0.6rem',fontWeight:600,fontFamily:'monospace'}}>verify_identity_check</span>
                      <span style={{opacity:0.3}}>→ Compliance Checks</span>
                    </div>
                  </div>
                </div>
                {/* Scenario 3 */}
                <div style={{display:'flex',flexDirection:'column',gap:'0.75rem',opacity:0.4}}>
                  <h3 style={{fontSize:'0.8rem',fontWeight:700,margin:0}}>Scenario 3: Compliance Checks</h3>
                  <div style={{marginLeft:'20px',borderLeft:'1px solid rgba(255,255,255,0.04)',paddingLeft:'16px'}}>
                    <div style={{display:'flex',alignItems:'flex-start',gap:'12px'}}>
                      <div style={{background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.06)',borderRadius:'4px',padding:'3px 6px',fontSize:'0.55rem',fontWeight:700,flexShrink:0}}>SAY</div>
                      <p style={{margin:0,fontSize:'0.75rem',fontStyle:'italic',lineHeight:1.5}}>"We'll now verify your details against our compliance system. This will only take a moment."</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bottom-decoration"></div>
          </div>
        </section>

        {/* Feature Grid Section */}
        <section className="feature-grid-section">
          <h2 className="grid-header animate-on-scroll">Get a new agent up <br />and running in no time</h2>
          <div className="features-container animate-on-scroll">
            {/* Card 1: Effortless Setup */}
            <div className="feature-card">
              <span className="f-tag">AGENT BUILDER</span>
              <h3 className="f-title">Effortless setup</h3>
              <p className="f-desc">Design new voice, chat, or multi-modal agents with as much or as little specificity as you need. Get started with transcripts, live recordings, or SOPs.</p>
              <div className="card-mockup">
                <div className="mock-inner">
                  <div className="mock-nav" style={{height:'85px'}}>Create new agent</div>
                  <div className="mock-tabs">
                    <div className="m-tabs-inner">
                      <div className="m-tab active">Chat</div>
                      <div className="m-tab">Voice</div>
                      <div className="m-tab">Multi-modal</div>
                    </div>
                  </div>
                  <div className="mock-content">
                    <h5>Add training documents</h5>
                    <p>Attach files to give your agent business context</p>
                    <div className="mock-drop">
                      <div className="drop-icons"><span>📁</span><span>📄</span><span>🖼️</span><span>🎵</span></div>
                      <span>Drag files here or click to browse</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Card 2: Easy Updates / Sugar AI */}
            <div className="feature-card">
              <span className="f-tag">BUILT-IN AI SUPPORT</span>
              <h3 className="f-title">Easy updates</h3>
              <p className="f-desc">If you can think it, Sugar can do it. Share simple chat instructions with your built-in AI developer as you design your ideal agent.</p>
              <div className="card-mockup">
                <div className="mock-inner">
                  <div className="mock-nav" style={{height:'85px'}}>
                    <div style={{display:'flex',alignItems:'center',gap:'10px',width:'100%'}}>
                      <span style={{fontWeight:700,fontSize:'0.95rem',color:'#fff'}}>Sugar</span>
                      <span className="enabled-pill" style={{fontSize:'0.55rem',padding:'1px 6px',fontWeight:700}}>Enabled</span>
                      <span style={{marginLeft:'auto',fontSize:'0.65rem',opacity:0.3}}>History</span>
                    </div>
                  </div>
                  <div className="mock-chat">
                    <div className="chat-bubble left">Hello! I'm Sugar, your AI developer. How can I help you today?</div>
                    <div className="chat-meta">Sugar • 1 min ago</div>
                    <div className="chat-bubble right" style={{background:'#fff',color:'#000'}}>
                      Can you add these APIs:<br /><span style={{color:'#4285f4',textDecoration:'underline'}}>docs.google.com/document</span>
                    </div>
                    <div className="chat-meta-right">Just now</div>
                    <div className="chat-bubble left">Great. I'll integrate those APIs and guide you through the setup.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <h2 className="grid-header animate-on-scroll">Control exactly how your <br />agents show up</h2>
          <div className="features-container">
            {/* Card 3: Precise Customization / Code Editor */}
            <div className="feature-card animate-on-scroll">
              <span className="f-tag">POLICY WRITING</span>
              <h3 className="f-title">Precise customization</h3>
              <p className="f-desc">Define support rules and workflows with specificity so your agent feels like an extension of your business.</p>
              <div className="card-mockup" style={{width:'100%',height:'500px',marginTop:'2rem',borderRadius:'12px 12px 0 0',background:'#080808'}}>
                <div className="mock-inner" style={{background:'transparent'}}>
                  <div className="mock-nav" style={{padding:'0 25px',gap:'15px',background:'transparent',borderBottom:'1px solid rgba(255,255,255,0.08)',height:'100px'}}>
                    <div className="mock-dot" style={{width:'24px',height:'24px',background:'linear-gradient(135deg, #ff7e5f, #feb47b)',borderRadius:'50%'}}></div>
                    <span style={{fontSize:'0.85rem',fontWeight:700,color:'#fff'}}>Gold AI support agent</span>
                    <div style={{display:'flex',alignItems:'center',gap:'18px',marginLeft:'auto'}}>
                      <div style={{display:'flex',alignItems:'center',gap:'5px',opacity:0.4,fontSize:'0.65rem',fontWeight:500}}><span>✎</span> Draft</div>
                      <div style={{display:'flex',alignItems:'center',gap:'5px',fontSize:'0.65rem',fontWeight:500,color:'#34d399'}}><span>✓</span> Updated</div>
                      <button style={{background:'#000',color:'#fff',border:'1px solid rgba(255,255,255,0.15)',borderRadius:'8px',padding:'8px 18px',fontSize:'0.7rem',fontWeight:700,cursor:'pointer',display:'flex',alignItems:'center',gap:'8px'}}>
                        <span>🚀</span> Deploy agent
                      </button>
                    </div>
                  </div>
                  <div style={{padding:'25px 25px 15px'}}>
                    <div style={{color:'#fff',fontSize:'1.3rem',fontWeight:700,marginBottom:'6px'}}>Fetch User Profile</div>
                    <div style={{fontSize:'0.75rem',color:'rgba(255,255,255,0.3)'}}>Loads a user's profile from your API and stores name + tier for later steps.</div>
                  </div>
                  <div style={{display:'flex',gap:'20px',padding:'12px 25px',borderBottom:'1px solid rgba(255,255,255,0.05)',fontSize:'0.65rem',fontWeight:600,color:'rgba(255,255,255,0.4)'}}>
                    <span style={{color:'#fff',borderBottom:'2px solid #fff',paddingBottom:'4px'}}>Code</span>
                    <span>Input Schema</span><span>APIs</span><span>Global Variables</span>
                  </div>
                  <div className="mock-content" style={{padding:'25px',flex:1,textAlign:'left',display:'flex',flexDirection:'column'}}>
                    <div style={{fontFamily:'monospace',fontSize:'0.75rem',lineHeight:1.6,color:'rgba(255,255,255,0.8)',display:'flex',gap:'15px'}}>
                      <div style={{color:'rgba(255,255,255,0.15)',textAlign:'right',userSelect:'none'}}>1<br/>2<br/>3<br/>4<br/>5<br/>6<br/>7<br/>8<br/>9<br/>10</div>
                      <div style={{flex:1}}>
                        <div style={{color:'#6a9955'}}># Loads a user's profile and updates global store</div>
                        <div style={{color:'#9cdcfe'}}>store_updates = {'{}'}</div>
                        <div style={{color:'#9cdcfe'}}>assistant_message = ""</div>
                        <div style={{height:'10px'}}></div>
                        <div><span style={{color:'#c586c0'}}>try</span>:</div>
                        <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={{color:'#6a9955'}}># API result</span></div>
                        <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={{color:'#9cdcfe'}}>result</span> = <span style={{color:'#569cd6'}}>await</span> get_user_profile(user_id)</div>
                        <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={{color:'#c586c0'}}>if</span> not result.get(<span style={{color:'#ce9178'}}>"success"</span>):</div>
                        <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style={{color:'#9cdcfe'}}>assistant_message</span> = <span style={{color:'#ce9178'}}>"Could not fetch"</span></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 4: Simulations */}
            <div className="feature-card animate-on-scroll">
              <span className="f-tag">SIMULATIONS</span>
              <h3 className="f-title">Refine as you go</h3>
              <p className="f-desc">Run test cases and iterate agent behavior for support that keeps getting better and more reliable.</p>
              <div className="card-mockup" style={{width:'100%',height:'380px',marginTop:'2rem',borderRadius:'12px 12px 0 0',background:'#080808'}}>
                <div className="mock-inner" style={{background:'transparent'}}>
                  <div className="mock-nav" style={{padding:'0 25px',gap:'15px',background:'transparent',borderBottom:'1px solid rgba(255,255,255,0.08)',height:'100px'}}>
                    <div className="mock-dot" style={{width:'24px',height:'24px',background:'linear-gradient(135deg, #ff7e5f, #feb47b)',borderRadius:'50%'}}></div>
                    <span style={{fontSize:'0.85rem',fontWeight:700,color:'#fff'}}>Gold AI support agent</span>
                    <div style={{display:'flex',alignItems:'center',gap:'20px',marginLeft:'auto'}}>
                      <div style={{opacity:0.4,fontSize:'0.8rem'}}>✎</div>
                      <div style={{display:'flex',alignItems:'center',gap:'6px',fontSize:'0.65rem',fontWeight:500,color:'#34d399'}}><span>✓</span> an hour ago</div>
                      <button style={{background:'#000',color:'#fff',border:'1px solid rgba(255,255,255,0.15)',borderRadius:'8px',padding:'10px 22px',fontSize:'0.7rem',fontWeight:700,cursor:'pointer',display:'flex',alignItems:'center',gap:'10px'}}>
                        <span>🚀</span> Deploy
                      </button>
                    </div>
                  </div>
                  <div className="mock-content" style={{padding:'25px',flex:1}}>
                    <div style={{color:'#fff',fontSize:'1.4rem',fontWeight:700,marginBottom:'25px'}}>Test results</div>
                    <div style={{display:'flex',justifyContent:'space-between',gap:'15px',marginBottom:'30px'}}>
                      {[{label:'Pass Rate',val:'99%',sub:'Based on 1,250 simulations'},{label:'Simulations passed',val:'1,240',sub:'All conditions met'},{label:'Simulations failed',val:'10',sub:'Failure conditions met'}].map(s=>(
                        <div key={s.label} style={{background:'rgba(255,255,255,0.03)',padding:'20px',borderRadius:'12px',flex:1,border:'1px solid rgba(255,255,255,0.03)'}}>
                          <div style={{fontSize:'0.75rem',color:'rgba(255,255,255,0.4)',marginBottom:'8px'}}>{s.label}</div>
                          <div style={{fontSize:'2rem',fontWeight:700,color:'#fff',marginBottom:'12px'}}>{s.val}</div>
                          <div style={{fontSize:'0.6rem',color:'rgba(255,255,255,0.2)'}}>{s.sub}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{display:'flex',justifyContent:'space-between',padding:'10px 15px',background:'rgba(255,255,255,0.02)',borderRadius:'8px',fontSize:'0.8rem',fontWeight:700,color:'#fff'}}>
                      <span>Test case</span><span>Status</span><span>Pass rate</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="how-it-works-section animate-on-scroll">
          <div className="how-header">
            <span className="how-tag">How it works</span>
            <h2 className="how-title">Lightning-quick deployment</h2>
          </div>
          <div className="how-grid">
            <div className="how-visual">
              <div className="how-progress-bar">
                <div className="how-progress-fill" ref={progressRef}></div>
              </div>
            </div>
            <div className="how-step active" onClick={e => updateProgress(33, '#8a2be2', e.currentTarget)}>
              <span className="how-step-day" style={{'--step-color': '#8a2be2'} as React.CSSProperties}>Day 1</span>
              <h3 className="how-step-title">Get started</h3>
              <p className="how-step-desc">Wave ingests your past policies and auto-drafts a baseline. You review key intents and edge cases.</p>
            </div>
            <div className="how-step" onClick={e => updateProgress(66, '#d4a5ff', e.currentTarget)}>
              <span className="how-step-day" style={{'--step-color': '#d4a5ff'} as React.CSSProperties}>Day 6</span>
              <h3 className="how-step-title">Build &amp; Validate</h3>
              <p className="how-step-desc">Modular code + APIs deliver a review-ready version. Run manual QA; Wave refines revisions into a release-ready policy.</p>
            </div>
            <div className="how-step" onClick={e => updateProgress(100, '#ff5f00', e.currentTarget)}>
              <span className="how-step-day" style={{'--step-color': '#ff5f00'} as React.CSSProperties}>Day 12</span>
              <h3 className="how-step-title">Full launch</h3>
              <p className="how-step-desc">Test-launch to 1% of call traffic, iterate with logs + feedback, then scale to 100% based on KPI insights.</p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta-banner-section">
          <div className="cta-banner-card">
            <span className="cta-badge">GET A PERSONALIZED DEMO</span>
            <h2 className="cta-title">Ready to see the Wave AI agent in action?</h2>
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

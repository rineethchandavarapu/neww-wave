import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useScrollAnimations } from '../hooks/useScrollAnimations'
import { IlluminatedHero } from '../components/illuminated-hero'

export default function Insights() {
  useScrollAnimations()

  useEffect(() => {
    document.title = 'Insights - Wave'
  }, [])

  return (
    <>
      <Navbar activePage="insights" />
      <main>

        {/* ── HERO ── */}
        <IlluminatedHero>
          {/* Dashboard Mockup (Moved to its own section beneath the hero) */}
          <section className="insights-dashboard-wrapper animate-on-scroll" style={{ marginTop: '2rem', zIndex: 10, position: 'relative' }}>
            <div className="insights-dashboard-mockup">
                {/* Sidebar */}
                <div className="dash-sidebar">
                  <div className="sidebar-top">
                    <div className="side-logo"><span className="logo-node">N</span> Nexus</div>
                  </div>
                  <div className="side-nav-group">
                    <label>Analytics</label>
                    <a href="#"><span className="s-icon"></span> Dashboard</a>
                    <a href="#"><span className="s-icon">🎫</span> Tickets</a>
                    <a href="#" className="active"><span className="s-icon">💡</span> Insights</a>
                    <a href="#"><span className="s-icon">↗</span> Journeys</a>
                  </div>
                  <div className="side-nav-group">
                    <label>Agents</label>
                    <a href="#"><span className="s-icon">⊡</span> Agent Canvas</a>
                    <a href="#"><span className="s-icon">🕮</span> Knowledge</a>
                    <a href="#"><span className="s-icon">⚡</span> APIs</a>
                    <a href="#"><span className="s-icon">📱</span> Mobile numbers</a>
                    <a href="#"><span className="s-icon">¶</span> Intents</a>
                    <a href="#"><span className="s-icon">‡</span> Custom fields</a>
                  </div>
                  <div className="side-nav-group">
                    <label>Review</label>
                    <a href="#"><span className="s-icon">○</span> Manual QA</a>
                  </div>
                  
                  <div className="side-nav-system-status" style={{ marginTop: '3rem', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1rem', paddingLeft: '10px', paddingRight: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.72rem', color: '#ffffff80', marginBottom: '16px' }}>
                       <div style={{display:'flex', alignItems:'center', gap:'10px'}}><span style={{color: '#10b981', fontSize: '10px', opacity: 0.8}}>●</span> Remaining memory</div>
                       <span style={{background: 'rgba(255,255,255,0.05)', padding: '2px 8px', borderRadius: '4px', fontSize: '0.65rem'}}>High</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.72rem', color: '#ffffff80', marginBottom: '16px' }}>
                       <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
                         <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{opacity: 0.4}}><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                         Last locked by
                       </div>
                       <span style={{background: 'rgba(255,255,255,0.05)', padding: '2px 8px', borderRadius: '4px', fontSize: '0.65rem'}}>Internal system</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.72rem', color: '#ffffff80' }}>
                       <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
                         <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{opacity: 0.4}}><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
                         Dev mode
                       </div>
                       <div style={{width: '24px', height: '14px', background: 'rgba(255,255,255,0.1)', borderRadius: '10px', position: 'relative'}}>
                          <div style={{position:'absolute', left:'2px', top:'2px', width:'10px', height:'10px', borderRadius:'50%', background:'#ffffff50'}}></div>
                       </div>
                    </div>
                  </div>
                </div>

                {/* Main Content */}
                <div className="dash-main">
                  <div className="main-top-bar">
                    <div className="breadcrumb">Resolution Rate Improvement (Voice)</div>
                    <div className="top-actions">
                      <span className="pill-btn" style={{display:'flex',alignItems:'center',gap:'4px'}}>Voice <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg></span>
                      <span className="pill-btn" style={{display:'flex',alignItems:'center',gap:'4px'}}>Today, 12:25 AM <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg></span>
                      <button className="btn-generate">+ Generate insights</button>
                      <div style={{display:'flex',alignItems:'center',gap:'10px',marginLeft:'4px',opacity:0.6}}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4"/></svg>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l3 3"/></svg>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3z"/></svg>
                      </div>
                    </div>
                  </div>
                  <div className="main-body">
                    <div className="dash-header-row">
                      <h2 className="body-title">Insights</h2>
                    </div>
                    <div className="insights-content-grid">
                      <div className="insights-feed">
                        <div className="feed-item">
                          <div className="feed-header">
                            <span className="tag-blue">Policy Modification</span>
                            <h4>Fallback workflow</h4>
                          </div>
                          <p>928 tickets were escalated because the delivery confirmation step failed due to system limits. Adding a short scripted fallback before transferring to a human agent would let the AI resolve most of these cases automatically.</p>
                          <div className="feed-stat">928 tickets <span className="green-up">13.8% improvement</span></div>
                        </div>
                        <div className="feed-item">
                          <div className="feed-header">
                            <span className="tag-orange">Delivery Resolution</span>
                            <h4>Implementing retry mechanism</h4>
                          </div>
                          <p>750 tickets failed due to temporary network timeouts during delivery updates. Introducing an automatic retry mechanism will recover most of these deliveries without manual escalation.</p>
                          <div className="feed-stat">750 tickets <span className="green-up">2.2% improvement</span></div>
                        </div>
                      </div>
                      <div className="insights-visuals">
                        <h2 className="body-title" style={{fontSize: '0.9rem', marginBottom: '16px', color: '#fff'}}>Resolution Rate Improvement (Voice)</h2>
                        <div className="visual-card">
                          <div className="rc-graphic-inner-box">
                            <div className="rc-box-header">
                              <div className="rc-gauge-sub">IMPROVEMENT OPPORTUNITY</div>
                              <div className="rc-gauge-pct">+ 75%</div>
                            </div>
                            <div className="gauge-svg-wrap" style={{overflow:'visible'}}>
                              <svg viewBox="0 0 200 150" style={{width:'100%',height:'auto',overflow:'visible'}}>
                                <defs>
                                  <linearGradient id="rainbowSweep" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#7e22ce" />
                                    <stop offset="15%" stopColor="#3b82f6" />
                                    <stop offset="30%" stopColor="#10b981" />
                                    <stop offset="50%" stopColor="#facc15" />
                                    <stop offset="70%" stopColor="#f97316" />
                                    <stop offset="85%" stopColor="#ef4444" />
                                    <stop offset="100%" stopColor="#dc2626" />
                                  </linearGradient>
                                </defs>
                                <g>
                                  <path d="M 30 140 A 70 70 0 0 1 170 140" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="40" strokeLinecap="butt" />
                                  <path d="M 30 140 A 70 70 0 0 1 170 140" fill="none" stroke="url(#rainbowSweep)" strokeWidth="40" strokeLinecap="butt" strokeDasharray="7 3" />
                                  <path d="M 30 140 A 70 70 0 0 1 170 140" fill="none" stroke="url(#rainbowSweep)" strokeWidth="40" strokeLinecap="butt" filter="blur(15px)" opacity="0.3" />
                                </g>
                              </svg>
                            </div>
                          </div>
                          <div className="card-footer-stats">
                            <div className="stat-box">
                              <div className="s-val">928 <span className="s-sm">↗ 13.8%</span></div>
                              <div className="s-lab">Fallback workflow for quota exceeded</div>
                            </div>
                            <div className="stat-box">
                              <div className="s-val">750 <span className="s-sm">↗ 2.2%</span></div>
                              <div className="s-lab">Automatic retry mechanism for failed requests</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="dash-bottom-fade"></div>
            </section>
        </IlluminatedHero>

        {/* Transition fade into the next section */}
        <div style={{ width: '100%', height: '250px', background: 'linear-gradient(to bottom, transparent 0%, var(--bg-dark) 100%)', position: 'relative', zIndex: 1, marginTop: '-250px', marginBottom: '0', pointerEvents: 'none' }}></div>

        {/* ── BOOST SUPPORT ── */}
        <section className="boost-support-section animate-on-scroll" style={{ position: 'relative', zIndex: 2, marginTop: '0' }}>
          <div className="boost-container">
            <h2 className="serif-heading boost-title" style={{ marginBottom: '80px' }}>Boost support performance</h2>
            <div className="boost-grid">
              <div className="boost-card">
                <div className="boost-card-header">
                  <div className="boost-overline">IMPROVE AGENTS</div>
                  <h3>Quickly fix flags</h3>
                  <p>Catch signals and implement fixes<br />before they turn into problems.</p>
                </div>
                <div className="boost-mockup-wrap">
                  <div className="tickets-mockup">
                    <div className="tickets-top">
                      <div className="tickets-brand">
                        <div className="m-dot gradient-dot"></div>
                        <span>Gold AI support agent</span>
                        <span className="m-icon">⟳</span>
                      </div>
                      <div className="tickets-actions">
                        <span className="m-icon">✎</span>
                        <span className="m-status green">✔ an hour ago</span>
                      </div>
                    </div>
                    <div className="tickets-body">
                      <h4>Tickets</h4>
                      <div className="tickets-filters">
                        <div className="search-bar"><span className="m-icon">⚲</span> Search tickets...</div>
                        <div className="filter-dropdowns">
                          <span className="m-pill">Voice ▾</span>
                          <span className="m-pill">Operations ▾</span>
                        </div>
                      </div>
                      <div className="tickets-table">
                        <div className="t-row t-head">
                          <div className="t-col">Created ▾</div>
                          <div className="t-col">Sentiment ▾</div>
                          <div className="t-col">Agent</div>
                          <div className="t-col">From ▾</div>
                          <div className="t-col">Resolution</div>
                        </div>
                        <div className="t-row">
                          <div className="t-col date">Today, 12:15 PM</div>
                          <div className="t-col sentiment green">☺ Happy</div>
                          <div className="t-col val">Customer Service Rep</div>
                          <div className="t-col val">+1 (415) 555-0190</div>
                          <div className="t-col status green">● Resolved</div>
                        </div>
                        <div className="t-row fade-row">
                          <div className="t-col date">Today, 11:58 AM</div>
                          <div className="t-col sentiment red">☹ Unhappy</div>
                          <div className="t-col val">Mid Delivery Agent</div>
                          <div className="t-col val">+1 (628) 220-8289</div>
                          <div className="t-col status orange">● Transferr</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="boost-card">
                <div className="boost-card-header">
                  <div className="boost-overline">POWERFUL ANALYTICS</div>
                  <h3>Smart suggestions</h3>
                  <p>Get tips for improving your agent to reduce<br />transfers, boost resolution,<br />streamline operations, or any KPI you're working towards.</p>
                </div>
                <div className="boost-mockup-wrap stacked-mockup">
                  <div className="stack-card card-3"><span className="s-head">Insight</span></div>
                  <div className="stack-card card-2"><span className="s-head">Insight</span></div>
                  <div className="stack-card card-1">
                    <div className="stack-top">Insight</div>
                    <div className="stack-content">
                      <div className="stack-badges">
                        <span className="tag-blue">🔗 Policy modification</span>
                        <span className="tag-green-outline">↗ 20% improvement</span>
                      </div>
                      <h4>Enable automatic redaction and compliance flagging through AI</h4>
                      <p>Reduce escalations by enabling AI to handle address issues directly</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── SEAMLESS UPDATES ── */}
        <section className="seamless-updates-section animate-on-scroll">
          <div className="boost-container">
            <h2 className="serif-heading boost-title" style={{ marginBottom: '80px' }}>Seamlessly implement updates</h2>
            <div className="seamless-card">
              <div className="boost-card-header">
                <div className="boost-overline">IMPLEMENTATION</div>
                <h3>Prioritize the most impactful updates</h3>
                <p>See projected outcomes for suggested changes so you can<br />focus on the policy updates that will make the biggest impact.</p>
              </div>
              <div className="seamless-mockup-wrap">
                <div className="dash-panel-mockup">
                  <div className="panel-sidebar">
                    <div className="panel-logo"><span className="logo-node">N</span> Nexus</div>
                    <div className="panel-nav">
                      <label>Analytics</label>
                      <a href="#" className="active"><span className="i-icon purple">💡</span> Insights</a>
                      <a href="#"><span className="i-icon">square</span> Dashboard</a>
                      <a href="#"><span className="i-icon">🎫</span> Tickets</a>
                      <a href="#"><span className="i-icon">↗</span> Journeys</a>
                    </div>
                    <div className="panel-nav" style={{marginTop:'20px'}}>
                      <label>Review ▾</label>
                      <a href="#"><span className="i-icon">○</span> Manual QA ▾</a>
                    </div>
                  </div>
                  <div className="panel-main">
                    <div className="panel-top">
                      <div className="panel-breadcrumb">Resolution Rate Improvement (Voice)</div>
                      <div className="panel-actions"><span>⟳</span> <span>?</span> <span>⚙</span></div>
                    </div>
                    <div className="panel-body">
                      <div className="panel-header-row">
                        <div className="panel-left-stats">
                          <h4>Resolution Rate Improvement (Voice)</h4>
                          <div className="huge-stat">60% <span className="green-pct">↗ 14%</span></div>
                          <div className="sub-stat">1,302 of 2,170 tickets</div>
                        </div>
                        <div className="panel-right-nav">&lt; &nbsp; Insight 1 of 28 &nbsp; &gt;</div>
                      </div>
                      <div className="impact-rows">
                        <div className="impact-item">
                          <div className="impact-text-row">
                            <div className="impact-badge-title">
                              <span className="tag-blue">Policy Modification</span>
                              <span className="impact-title">Add self-service reservation modification flow</span>
                            </div>
                            <div className="impact-stats-right">
                              <span className="impact-count">680 tickets</span>
                              <span className="impact-green">6.5% improvement</span>
                            </div>
                          </div>
                          <div className="ib-track">
                            <div className="ib-seg ib-thin"></div><div className="ib-seg ib-thin"></div>
                            <div className="ib-seg" style={{width:'25px'}}></div>
                            <div className="ib-seg ib-thin"></div>
                            <div className="ib-seg" style={{width:'15px'}}></div>
                            <div className="ib-seg ib-thin"></div><div className="ib-seg ib-thin"></div>
                            <div className="ib-gap" style={{width:'8px'}}></div>
                            <div className="ib-seg ib-thin"></div><div className="ib-seg ib-thin"></div>
                            <div className="ib-gap" style={{width:'25px'}}></div>
                            <div className="ib-seg ib-thin"></div><div className="ib-seg ib-thin"></div><div className="ib-seg ib-thin"></div>
                            <div className="ib-seg" style={{width:'35px'}}></div>
                            <div className="ib-gap" style={{width:'10px'}}></div>
                            <div className="ib-seg ib-thin"></div><div className="ib-seg ib-thin"></div>
                          </div>
                        </div>
                        <div className="impact-item">
                          <div className="impact-text-row">
                            <div className="impact-badge-title">
                              <span className="tag-orange" style={{background:'rgba(245,158,11,0.15)',color:'#fbbf24',padding:'3px 8px',borderRadius:'6px',fontSize:'0.55rem',border:'none'}}>Knowledge Gap</span>
                              <span className="impact-title">Add FAQ and handling rules</span>
                            </div>
                            <div className="impact-stats-right">
                              <span className="impact-count">120 tickets</span>
                              <span className="impact-green">0.8% improvement</span>
                            </div>
                          </div>
                          <div className="ib-track">
                            <div className="ib-gap" style={{width:'45%'}}></div>
                            <div className="ib-seg ib-thin"></div><div className="ib-seg ib-thin"></div>
                            <div className="ib-seg" style={{width:'8px'}}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── FEEDBACK TRACK ── */}
        <section className="feedback-track-section">
          <div className="feedback-header">
            <div className="tag-title"><span className="green-dot"></span> HOW IT WORKS</div>
            <h2 className="serif-heading">Continuous feedback,<br />constant improvement</h2>
            <p>Turn every flag into an opportunity to refine your agent.</p>
          </div>
          <div className="feedback-cards-container">
            <div className="feedback-scroll-track">
              {[1, 2].map(set => (
                <div className="track-group" key={set} aria-hidden={set === 2 ? true : undefined}>
                  <div className="f-card"><div className="c-icon">⚙&#xFE0E;</div><h3>Deploy updates</h3><p>Launch policy changes to controlled slices</p></div>
                  <div className="f-card"><div className="c-icon">⇗</div><h3>Go live</h3><p>Activate your policy with AI-reviewed logic</p></div>
                  <div className="f-card"><div className="c-icon">∿</div><h3>Monitor KPIs</h3><p>Track performance metrics in real-time</p></div>
                  <div className="f-card"><div className="c-icon">✧</div><h3>Get smart suggestions</h3><p>Nexus analyzes data and offers improvement areas</p></div>
                  <div className="f-card"><div className="c-icon">👁&#xFE0E;</div><h3>Human review</h3><p>Manually QA and approve Copilot suggestions</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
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

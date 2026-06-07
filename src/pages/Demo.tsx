import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

interface FormState {
  firstName: string
  lastName: string
  email: string
  consent: boolean
}

const personalDomains = ['gmail', 'yahoo', 'hotmail', 'outlook', 'icloud', 'aol', 'protonmail']

function isBusinessEmail(email: string) {
  const domain = (email.split('@')[1] ?? '').toLowerCase()
  return domain.length > 0 && !personalDomains.some(d => domain.includes(d))
}

export default function Demo() {
  const navigate = useNavigate()
  const [form, setForm] = useState<FormState>({ firstName: '', lastName: '', email: '', consent: true })
  const [emailError, setEmailError] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    document.title = 'Request a Demo — Wave'
    document.documentElement.style.height = '100%'
    document.body.style.overflow = 'hidden'
    document.body.style.height = '100%'
    document.body.style.margin = '0'
    document.body.style.background = '#f5f5f0'
    const root = document.getElementById('root')
    if (root) { root.style.height = '100%'; root.style.overflow = 'hidden' }
    return () => {
      document.documentElement.style.height = ''
      document.body.style.overflow = ''
      document.body.style.height = ''
      document.body.style.margin = ''
      document.body.style.background = ''
      const root = document.getElementById('root')
      if (root) { root.style.height = ''; root.style.overflow = '' }
    }
  }, [])

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value, type, checked } = e.target
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
    if (name === 'email') setEmailError(false)
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!isBusinessEmail(form.email)) { setEmailError(true); return }
    setEmailError(false)
    setLoading(true)
    setTimeout(() => { setLoading(false); setSubmitted(true) }, 1200)
  }

  const canSubmit = form.firstName.trim() && form.lastName.trim() && form.email.trim() && form.consent && !loading

  return (
    <>
      <style>{`
        /* ── Reset ── */
        .demo-page-wrapper * { box-sizing: border-box; margin: 0; padding: 0; }
        .demo-page-wrapper {
          position: fixed; inset: 0;
          display: grid; grid-template-columns: 1.1fr 1fr;
          background: #ffffff;
          font-family: 'Inter', -apple-system, sans-serif;
          overflow: hidden;
        }

        /* ── Close Button ── */
        .demo-x-close {
          position: absolute; top: 1.5rem; right: 2rem;
          text-decoration: none; color: #94a3b8;
          font-size: 2rem; font-weight: 300; z-index: 100;
          transition: color 0.3s; line-height: 1;
          width: 36px; height: 36px;
          display: flex; align-items: center; justify-content: center;
          border-radius: 50%;
        }
        .demo-x-close:hover { color: #000; background: rgba(0,0,0,0.05); }

        /* ═══════════════════════════════════
           LEFT PANEL — Rounded Visual Card
           ═══════════════════════════════════ */
        .demo-left-panel {
          padding: 0.4rem 1.2rem 3.2rem;
          display: flex;
        }
        .demo-visual-card {
          flex: 1;
          background: linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.5) 100%),
            url('/nature_waterfall.png') center/cover no-repeat;
          border-radius: 20px;
          padding: 2rem 2.2rem;
          display: flex;
          flex-direction: column;
          color: #ffffff;
          position: relative;
          overflow: hidden;
        }

        /* Logo */
        .demo-card-logo {
          display: flex; align-items: center; gap: 0.5rem;
          text-decoration: none; color: #fff; margin-bottom: 1.2rem;
        }
        .demo-card-logo img { height: 22px; }
        .demo-card-logo span { font-weight: 700; font-size: 1.1rem; letter-spacing: -0.01em; }

        /* Hero headline */
        .demo-card-content { flex: 1; display: flex; flex-direction: column; justify-content: flex-start; }
        .demo-card-content h1 {
          font-family: 'Cormorant Garamond', serif;
          font-size: 2.4rem; line-height: 1; font-weight: 300;
          letter-spacing: -0.03em; margin-bottom: 1.2rem;
        }
        .demo-card-content h1 em { font-style: italic; font-weight: 400; }

        /* Benefits */
        .demo-benefits { display: flex; flex-direction: column; gap: 0.7rem; margin-bottom: 1.2rem; }
        .demo-benefit-row {
          display: flex; align-items: center; gap: 0.6rem;
          font-size: 0.85rem; color: rgba(255,255,255,0.95); font-weight: 500;
        }
        .demo-benefit-icon { font-size: 0.9rem; }

        /* Testimonial Card */
        .demo-testimonial {
          background: #ffffff; border-radius: 14px; padding: 1.2rem 1.4rem;
          color: #000; box-shadow: 0 12px 40px rgba(0,0,0,0.2);
        }
        .demo-testimonial-brand {
          display: flex; align-items: center; gap: 0.5rem;
          margin-bottom: 0.8rem;
        }
        .demo-testimonial-brand svg { width: 16px; height: 16px; }
        .demo-testimonial-brand span {
          font-weight: 900; font-size: 0.7rem; letter-spacing: 0.08em;
          text-transform: uppercase; color: #ff3300;
        }
        .demo-testimonial-quote {
          font-size: 0.78rem; line-height: 1.5; color: #333; margin-bottom: 0.8rem;
        }
        .demo-testimonial-stats {
          display: flex; gap: 1rem; align-items: center;
          border-top: 1px solid #eee; padding-top: 0.7rem;
        }
        .demo-stat b { font-size: 0.85rem; display: flex; align-items: center; gap: 0.2rem; color: #000; }
        .demo-stat span { font-size: 0.6rem; color: #888; display: block; margin-top: 0.1rem; }
        .demo-stat-avatar {
          display: flex; align-items: center; gap: 0.5rem; margin-left: auto;
          font-size: 0.8rem; color: #666;
        }
        .demo-stat-avatar .avatar-circle {
          width: 28px; height: 28px; border-radius: 50%;
          background: #e5e7eb; display: flex; align-items: center; justify-content: center;
          font-size: 0.7rem; color: #6b7280;
        }

        /* Trust section */
        .demo-trust-section {
          margin-top: auto; padding-top: 1rem;
        }
        .demo-trust-label {
          font-size: 0.75rem; color: rgba(255,255,255,0.65);
          margin-bottom: 0.6rem; font-weight: 500;
        }
        .demo-trust-logos {
          display: flex; align-items: center; gap: 1.2rem;
          flex-wrap: wrap;
        }
        .demo-trust-logos span {
          font-size: 0.7rem; font-weight: 700; color: rgba(255,255,255,0.55);
          letter-spacing: 0.02em; text-transform: uppercase;
        }

        /* Security badges */
        .demo-security-section {
          display: flex; align-items: center; gap: 0.5rem;
          margin-top: 0.8rem; padding-top: 0.7rem;
          border-top: 1px solid rgba(255,255,255,0.12);
        }
        .demo-security-label {
          font-size: 0.65rem; color: rgba(255,255,255,0.5);
          display: flex; align-items: center; gap: 0.3rem;
          margin-right: auto;
        }
        .demo-badge {
          width: 30px; height: 30px; border-radius: 6px;
          background: rgba(255,255,255,0.12);
          display: flex; align-items: center; justify-content: center;
          font-size: 0.45rem; font-weight: 800; color: rgba(255,255,255,0.7);
          letter-spacing: 0.02em; text-align: center; line-height: 1.1;
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255,255,255,0.1);
        }

        /* ═══════════════════════════════════
           RIGHT PANEL — Form
           ═══════════════════════════════════ */
        .demo-right-panel {
          display: flex; flex-direction: column;
          padding: 2.5rem 5rem;
          overflow-y: auto;
          position: relative;
          justify-content: flex-start;
        }

        /* Progress bar */
        .demo-progress-bar {
          width: 80px; height: 3px; background: #000;
          border-radius: 2px; margin-bottom: 1.8rem;
        }

        /* Brand header */
        .demo-form-brand {
          display: flex; align-items: center; gap: 0.5rem;
          margin-bottom: 1.5rem;
        }
        .demo-form-brand img { height: 24px; }
        .demo-form-brand span { font-weight: 700; font-size: 1.15rem; color: #000; }

        /* Form container */
        .demo-form-content { display: flex; flex-direction: column; max-width: 440px; }
        .demo-form-content h2 {
          font-family: 'Cormorant Garamond', serif;
          font-size: 2.2rem; font-weight: 300;
          letter-spacing: -0.02em; color: #000;
          margin-bottom: 0.3rem; line-height: 1.1;
        }
        .demo-form-subtitle {
          color: #64748b; font-size: 0.85rem; margin-bottom: 1.8rem;
        }

        /* Field grid */
        .demo-fields-row {
          display: grid; grid-template-columns: 1fr 1fr; gap: 1.2rem;
          margin-bottom: 1.2rem;
        }
        .demo-field { display: flex; flex-direction: column; gap: 0.4rem; }
        .demo-field label {
          font-size: 0.65rem; font-weight: 700; color: #64748b;
          letter-spacing: 0.06em; text-transform: uppercase;
        }
        .demo-field label .req { color: #ff3300; margin-left: 2px; }
        .demo-field input {
          background: transparent;
          border: none; border-bottom: 1.5px solid #e2e8f0;
          padding: 0.6rem 0;
          font-size: 0.9rem; outline: none; transition: 0.3s;
          font-family: 'Inter', sans-serif; color: #000;
        }
        .demo-field input::placeholder { color: #cbd5e1; }
        .demo-field input:focus { border-bottom-color: #000; }
        .demo-field input.input-error { border-bottom-color: #ff3300; }

        /* Full-width field */
        .demo-field-full { margin-bottom: 1.2rem; }

        .demo-error-hint {
          color: #ff3300; font-size: 0.8rem; margin-top: -0.8rem; margin-bottom: 1rem; display: block;
        }

        /* Consent */
        .demo-consent-row {
          display: flex; gap: 0.7rem; align-items: flex-start;
          margin: 1rem 0 1.5rem; font-size: 0.75rem; color: #64748b; line-height: 1.5;
        }
        .demo-consent-row input[type="checkbox"] {
          width: 20px; height: 20px; accent-color: #ff6600;
          flex-shrink: 0; cursor: pointer; margin-top: 1px;
          border-radius: 4px;
        }
        .demo-consent-row a { color: #000; font-weight: 600; text-decoration: underline; }

        /* Submit button */
        .demo-submit-btn {
          background: #000; color: #fff; width: 100%; padding: 1rem;
          border-radius: 100px; border: none; font-size: 0.9rem;
          font-weight: 600; cursor: pointer; transition: 0.4s;
          font-family: 'Inter', sans-serif;
        }
        .demo-submit-btn:hover:not(:disabled) {
          transform: translateY(-3px); box-shadow: 0 20px 50px rgba(0,0,0,0.15);
        }
        .demo-submit-btn:disabled { opacity: 0.4; cursor: not-allowed; }

        /* Success state */
        .demo-success {
          display: flex; flex-direction: column; align-items: flex-start;
          justify-content: center; gap: 1.2rem; flex: 1; max-width: 480px;
        }
        .demo-success-icon {
          width: 56px; height: 56px; border-radius: 50%; background: #000;
          display: flex; align-items: center; justify-content: center;
        }
        .demo-success h2 {
          font-family: 'Cormorant Garamond', serif;
          font-size: 3rem; font-weight: 300; letter-spacing: -0.02em; margin: 0; color: #000;
        }
        .demo-success p { color: #64748b; font-size: 0.95rem; margin: 0; line-height: 1.6; max-width: 380px; }

        /* ── Responsive ── */
        @media (max-width: 1100px) {
          .demo-page-wrapper { grid-template-columns: 1fr; }
          .demo-left-panel { display: none; }
          .demo-right-panel {
            padding: 2rem 1.5rem; align-items: center;
            justify-content: center;
          }
          .demo-fields-row { grid-template-columns: 1fr; gap: 0; }
          .demo-form-brand { justify-content: center; }
          .demo-form-content h2 { font-size: 2.5rem; text-align: center; }
          .demo-form-subtitle { text-align: center; }
          .demo-x-close { top: 1rem; right: 1rem; color: #111; }
        }
        @media (max-width: 1400px) and (min-width: 1101px) {
          .demo-right-panel { padding: 2.5rem 3.5rem; }
          .demo-visual-card { padding: 2rem 2.2rem; }
          .demo-card-content h1 { font-size: 2.8rem; }
        }
      `}</style>

      <div className="demo-page-wrapper">
        <Link to="/" className="demo-x-close" aria-label="Close">&times;</Link>

        {/* ── Left: Visual Brand Card ── */}
        <div className="demo-left-panel">
          <div className="demo-visual-card">
            <Link to="/" className="demo-card-logo">
              <img src="/waveai-white_logo-removebg-preview.png" alt="Wave" />
              <span>Wave</span>
            </Link>

            <div className="demo-card-content">
              <h1>Enterprise AI that<br /><em>runs</em> itself</h1>
              <div className="demo-benefits">
                <div className="demo-benefit-row">
                  <span className="demo-benefit-icon">✦</span> Agents that get smarter on their own.
                </div>
                <div className="demo-benefit-row">
                  <span className="demo-benefit-icon">📅</span> Live in weeks, not months.
                </div>
                <div className="demo-benefit-row">
                  <span className="demo-benefit-icon">🌐</span> Multi-channel in 99 languages.
                </div>
              </div>
            </div>

            {/* Trust section */}
            <div className="demo-trust-section">
              <p className="demo-trust-label">Trusted by world-class innovators</p>

              <div className="demo-security-section">
                <span className="demo-security-label">
                  🔒 Enterprise-grade security
                </span>
                <div className="demo-badge">SOC2<br/>TYPE II</div>
                <div className="demo-badge">AICPA</div>
                <div className="demo-badge">PCI</div>
                <div className="demo-badge">GDPR</div>
                <div className="demo-badge">ISO<br/>14001</div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Right: Form Panel ── */}
        <div className="demo-right-panel">
          <div className="demo-progress-bar"></div>

          <div className="demo-form-brand">
            <img src="/waveai-black_logo-removebg-preview.png" alt="Wave" />
            <span>Wave</span>
          </div>

          {submitted ? (
            <div className="demo-success">
              <div className="demo-success-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h2>You're on the list</h2>
              <p>
                Thanks, <strong>{form.firstName}</strong>! Our team will reach out to <strong>{form.email}</strong> within one business day.
              </p>
              <button className="demo-submit-btn" style={{ marginTop: '0.5rem' }} onClick={() => navigate('/')}>
                Back to home
              </button>
            </div>
          ) : (
            <div className="demo-form-content">
              <h2>Request a demo</h2>
              <p className="demo-form-subtitle">Get started by connecting with our team</p>

              <form onSubmit={handleSubmit} noValidate>
                <div className="demo-fields-row">
                  <div className="demo-field">
                    <label>First Name <span className="req">*</span></label>
                    <input type="text" name="firstName" placeholder="John" value={form.firstName} onChange={handleChange} required />
                  </div>
                  <div className="demo-field">
                    <label>Last Name <span className="req">*</span></label>
                    <input type="text" name="lastName" placeholder="Doe" value={form.lastName} onChange={handleChange} required />
                  </div>
                </div>

                <div className="demo-field demo-field-full">
                  <label>Email <span className="req">*</span></label>
                  <input
                    type="email"
                    name="email"
                    placeholder="jane.smith@enterprise.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className={emailError ? 'input-error' : ''}
                  />
                </div>
                {emailError && <span className="demo-error-hint">Please enter a business email address</span>}

                <div className="demo-consent-row">
                  <input type="checkbox" id="consent_cbox" name="consent" checked={form.consent} onChange={handleChange} />
                  <label htmlFor="consent_cbox">
                    By completing this form, I agree to receive communications from Wave. I can unsubscribe at any time. For more information, please review our <a href="#">Privacy Policy</a>.
                  </label>
                </div>

                <button type="submit" className="demo-submit-btn" disabled={!canSubmit}>
                  {loading ? 'Submitting…' : 'Continue'}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

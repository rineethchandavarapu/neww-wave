import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer animate-on-scroll">
      <div className="footer-watermark">WAVE</div>
      <div className="footer-container">
        <div className="footer-left">
          <Link to="/" className="logo" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <img src="/waveai-white_logo-removebg-preview.png" alt="Wave AI Logo" style={{ height: '32px' }} />
            <p style={{ margin: 0 }}>Wave</p>
          </Link>
          <div className="compliance-status">
            <span className="comp-dot"></span>
            COMPLIANT
          </div>
          <div className="compliance-badges">
            <div className="badge-item">SOC2</div>
            <div className="badge-item">ISO</div>
            <div className="badge-item">TC</div>
          </div>
        </div>

        <div className="footer-right">
          <div className="footer-col">
            <h3>Product</h3>
            <ul>
              <li><Link to="/agent-cortex">Agent Cortex</Link></li>
              <li><Link to="/insights">Insights</Link></li>
              <li><Link to="/voice-experience">Voice Experience</Link></li>
              <li><Link to="/browser-agent">Browser Agent</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Company</h3>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><Link to="/careers">Careers</Link></li>
              <li><a href="#">Trust Centre</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Legal</h3>
            <ul>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">News</a></li>

            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <p className="copyright">© 2026 Wave AI, Inc. | All rights reserved. | Developed by OurFirstCode Pvt Ltd</p>
          <div className="social-dock">
            <a href="#" className="social-link" aria-label="X">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <div className="soc-sep"></div>
            <a href="#" className="social-link" aria-label="LinkedIn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

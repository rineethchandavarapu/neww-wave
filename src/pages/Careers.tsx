import { useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import '../careers-styles.css'

export default function Careers() {
  useEffect(() => {
    document.title = 'Careers - Wave'
    // To ensure the white theme doesn't bleed, we wrap everything in .careers-page
  }, [])

  const departments = [
    { name: 'Engineering', count: 22 },
    { name: 'Revenue Operations', count: 1 },
    { name: 'Sales', count: 17 },
    { name: 'Strategy & Operations', count: 12 },
  ]

  return (
    <div className="careers-page">
      {/* We pass a prop or just let CSS handle the light navbar on this page */}
      <Navbar activePage="careers" />

      <main>
        <section className="careers-hero">
          <span className="careers-badge">CAREERS</span>
          <h1 className="careers-title">Shape the future of<br/>enterprise AI</h1>
          <p className="careers-subtitle">
            Join our world-class team to build the most advanced conversational AI agents<br/>
            for the world's largest companies.
          </p>
          <button className="btn-see-roles" onClick={() => {
            document.querySelector('.job-board-container')?.scrollIntoView({ behavior: 'smooth' })
          }}>See open roles</button>
        </section>

        <section className="job-board-container">
          <div className="filters-row">
            <div className="filter-select-wrapper">
              <select className="filter-select" defaultValue="">
                <option value="" disabled hidden>All teams</option>
                <option value="engineering">Engineering</option>
                <option value="sales">Sales</option>
                <option value="revenue">Revenue Operations</option>
                <option value="strategy">Strategy & Operations</option>
              </select>
            </div>
            
            <div className="filter-select-wrapper">
              <select className="filter-select" defaultValue="">
                <option value="" disabled hidden>All locations</option>
                <option value="remote">Remote</option>
                <option value="sf">San Francisco</option>
                <option value="ny">New York</option>
              </select>
            </div>

            <div className="filter-search-wrapper">
              <svg className="filter-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <input type="text" className="filter-search" placeholder="Search open positions" />
            </div>
          </div>

          <div className="open-positions-count">
            52 open positions
          </div>

          <div className="department-list">
            {departments.map((dept, idx) => (
              <div key={idx} className="department-item">
                <span className="department-name">{dept.name} ({dept.count})</span>
                <svg className="department-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

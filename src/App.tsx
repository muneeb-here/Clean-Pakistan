import { useEffect, useState } from 'react'
import { Building2, CircleUserRound, Landmark, ShieldCheck } from 'lucide-react'
import CitizenModule from './modules/citizen/CitizenModule'
import DispatcherModule from './modules/dispatcher/DispatcherModule'
import OfficerModule from './modules/officer/OfficerModule'
import { seedComplaints, seedNotices } from './data'
import type { Complaint, Role } from './types'

const roleLabels: Record<Role, string> = {
  citizen: 'Citizen',
  dispatcher: 'Dispatcher',
  officer: 'Officer / Public',
}

export default function App() {
  const [role, setRole] = useState<Role>('citizen')
  const [complaints, setComplaints] = useState<Complaint[]>(() => {
    try {
      const stored = localStorage.getItem('clean-pakistan-complaints')
      return stored ? JSON.parse(stored) : seedComplaints
    } catch {
      return seedComplaints
    }
  })

  useEffect(() => {
    localStorage.setItem('clean-pakistan-complaints', JSON.stringify(complaints))
  }, [complaints])

  function addComplaint(complaint: Complaint) {
    setComplaints((current) => [complaint, ...current])
  }

  function updateComplaint(id: string, changes: Partial<Complaint>) {
    setComplaints((current) =>
      current.map((item) => (item.id === id ? { ...item, ...changes } : item)),
    )
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Clean Pakistan home">
          <span className="brand-mark">
            <Landmark size={24} />
          </span>
          <span>
            <strong>Clean Pakistan</strong>
            <small>Municipal issue portal</small>
          </span>
        </a>
        <nav>
          <a href="#modules">Modules</a>
          <a href="#about">About</a>
        </nav>
        <div className="role-switcher">
          <ShieldCheck size={17} />
          <select value={role} onChange={(event) => setRole(event.target.value as Role)}>
            {Object.entries(roleLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow">Academic prototype · student project</span>
            <h1>Report it. Track it. Improve your community.</h1>
            <p>
              A simple civic issue portal for reporting local problems, routing them to the right
              department and showing public progress.
            </p>
            <div className="hero-actions">
              <button className="primary-button" onClick={() => setRole('citizen')}>
                <CircleUserRound size={18} />
                Report an issue
              </button>
              <button className="secondary-button" onClick={() => setRole('dispatcher')}>
                <Building2 size={18} />
                Open dispatcher view
              </button>
            </div>
          </div>
          <div className="hero-card">
            <span>Live demo snapshot</span>
            <div className="hero-stat">
              <strong>{complaints.length}</strong>
              <small>complaints in this browser</small>
            </div>
            <div className="hero-stat">
              <strong>{complaints.filter((item) => item.status === 'Resolved').length}</strong>
              <small>resolved reports</small>
            </div>
            <p>Demo data stays in your browser. Refreshing does not erase it.</p>
          </div>
        </section>

        <div id="modules">
          {role === 'citizen' && (
            <CitizenModule complaints={complaints} onAddComplaint={addComplaint} />
          )}
          {role === 'dispatcher' && (
            <DispatcherModule complaints={complaints} onUpdate={updateComplaint} />
          )}
          {role === 'officer' && (
            <OfficerModule
              complaints={complaints}
              notices={seedNotices}
              onUpdate={updateComplaint}
            />
          )}
        </div>

        <section className="about" id="about">
          <div>
            <span className="eyebrow">About this prototype</span>
            <h2>Built for a class presentation</h2>
            <p>
              This is a fictional, browser-only academic demo. It does not send reports to a real
              government department and does not collect real citizen data.
            </p>
          </div>
          <div className="team-list">
            <strong>Three presentation modules</strong>
            <span>Citizen reporting · Dispatcher review · Officer & public services</span>
            <small>Each student should review and explain one module before presenting.</small>
          </div>
        </section>
      </main>

      <footer>
        <span>Clean Pakistan · Academic prototype</span>
        <span>Not an official government service</span>
      </footer>
    </div>
  )
}

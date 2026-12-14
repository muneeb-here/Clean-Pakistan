import { useMemo, useState } from 'react'
import {
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  Megaphone,
  Map as MapIcon,
} from 'lucide-react'
import MapView from '../../components/MapView'
import type { Complaint, Notice } from '../../types'

interface OfficerModuleProps {
  complaints: Complaint[]
  notices: Notice[]
  onUpdate: (id: string, changes: Partial<Complaint>) => void
}

export default function OfficerModule({ complaints, notices, onUpdate }: OfficerModuleProps) {
  const [tab, setTab] = useState<'work' | 'public' | 'analytics'>('work')
  const [message, setMessage] = useState('')
  const work = complaints.filter((item) => item.status !== 'Resolved')
  const resolved = complaints.filter((item) => item.status === 'Resolved')

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>()
    complaints.forEach((item) => counts.set(item.category, (counts.get(item.category) ?? 0) + 1))
    return [...counts.entries()].sort((a, b) => b[1] - a[1])
  }, [complaints])

  function complete(item: Complaint) {
    onUpdate(item.id, {
      status: 'Resolved',
      timeline: [
        ...item.timeline,
        { label: 'Completion verified by dispatcher', date: new Date().toLocaleString() },
      ],
    })
    setMessage(`${item.reference} marked resolved`)
  }

  return (
    <section className="module">
      <div className="module-title">
        <div>
          <span className="eyebrow">Module 3 · Officer & public services</span>
          <h2>Field work, notices and analytics</h2>
          <p>Complete assigned work and show the community transparent public information.</p>
        </div>
        <div className="segmented">
          <button className={tab === 'work' ? 'active' : ''} onClick={() => setTab('work')}>
            <ClipboardCheck size={16} /> Work
          </button>
          <button className={tab === 'public' ? 'active' : ''} onClick={() => setTab('public')}>
            <Megaphone size={16} /> Public
          </button>
          <button className={tab === 'analytics' ? 'active' : ''} onClick={() => setTab('analytics')}>
            <BarChart3 size={16} /> Analytics
          </button>
        </div>
      </div>

      {tab === 'work' && (
        <div className="work-grid">
          {work.map((item) => (
            <article className="panel work-card" key={item.id}>
              <div className="card-top">
                <span className={`priority priority-${item.priority.toLowerCase()}`}>{item.priority}</span>
                <span>{item.reference}</span>
              </div>
              <h3>{item.category}</h3>
              <p>{item.description}</p>
              <div className="work-meta">
                <span>{item.department}</span>
                <span>{item.zone}</span>
              </div>
              <button className="secondary-button" onClick={() => complete(item)}>
                <CheckCircle2 size={17} />
                Mark completion
              </button>
            </article>
          ))}
          {message && <div className="notice-message wide">{message}</div>}
        </div>
      )}

      {tab === 'public' && (
        <div className="public-layout">
          <div className="panel public-map">
            <div className="panel-heading">
              <MapIcon size={20} />
              <div>
                <strong>Public issue map</strong>
                <span>Approximate locations · no personal details</span>
              </div>
            </div>
            <MapView complaints={complaints} height={360} />
          </div>
          <div className="notice-column">
            {notices.map((notice) => (
              <article className={notice.urgent ? 'panel notice-card urgent' : 'panel notice-card'} key={notice.id}>
                <span>{notice.date}</span>
                <h3>{notice.title}</h3>
                <p>{notice.body}</p>
              </article>
            ))}
          </div>
        </div>
      )}

      {tab === 'analytics' && (
        <div className="analytics-layout">
          <div className="stat-card">
            <span>Total reports</span>
            <strong>{complaints.length}</strong>
          </div>
          <div className="stat-card">
            <span>Resolved</span>
            <strong>{resolved.length}</strong>
          </div>
          <div className="stat-card">
            <span>Resolution rate</span>
            <strong>{complaints.length ? Math.round((resolved.length / complaints.length) * 100) : 0}%</strong>
          </div>
          <div className="panel chart-panel">
            <h3>Reports by category</h3>
            {categoryCounts.map(([label, count]) => (
              <div className="bar-row" key={label}>
                <div>
                  <span>{label}</span>
                  <strong>{count}</strong>
                </div>
                <div className="bar-track">
                  <span style={{ width: `${Math.max(12, (count / complaints.length) * 100)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}

import { useMemo, useState } from 'react'
import { AlertTriangle, Link2, Route, Users } from 'lucide-react'
import { departments } from '../../data'
import type { Complaint, Priority } from '../../types'

interface DispatcherModuleProps {
  complaints: Complaint[]
  onUpdate: (id: string, changes: Partial<Complaint>) => void
}

export default function DispatcherModule({ complaints, onUpdate }: DispatcherModuleProps) {
  const [selectedId, setSelectedId] = useState(complaints[0]?.id)
  const selected = complaints.find((item) => item.id === selectedId) ?? complaints[0]
  const [priority, setPriority] = useState<Priority>(selected?.priority ?? 'Medium')
  const [department, setDepartment] = useState(selected?.department ?? departments[0])
  const [message, setMessage] = useState('')

  const duplicates = useMemo(() => {
    if (!selected) return []
    return complaints.filter(
      (item) =>
        item.id !== selected.id &&
        item.category === selected.category &&
        Math.abs(item.lat - selected.lat) < 0.012 &&
        Math.abs(item.lng - selected.lng) < 0.012,
    )
  }, [complaints, selected])

  function assign() {
    if (!selected) return
    onUpdate(selected.id, {
      priority,
      department,
      status: 'Assigned',
      timeline: [
        ...selected.timeline,
        { label: `Assigned to ${department}`, date: new Date().toLocaleString() },
      ],
    })
    setMessage(`${selected.reference} assigned to ${department}`)
  }

  function linkDuplicate(item: Complaint) {
    if (!selected) return
    onUpdate(item.id, {
      duplicateOf: selected.reference,
      status: 'In review',
      timeline: [
        ...item.timeline,
        { label: `Linked to ${selected.reference}`, date: new Date().toLocaleString() },
      ],
    })
    setMessage(`${item.reference} linked to ${selected.reference}`)
  }

  return (
    <section className="module">
      <div className="module-title">
        <div>
          <span className="eyebrow">Module 2 · Dispatcher review</span>
          <h2>Review, route and assign</h2>
          <p>Check duplicate candidates and send work to the right department.</p>
        </div>
      </div>
      <div className="dispatcher-layout">
        <div className="panel queue">
          <div className="panel-heading">
            <Users size={20} />
            <div>
              <strong>Complaint queue</strong>
              <span>{complaints.length} demo complaints</span>
            </div>
          </div>
          {complaints.map((item) => (
            <button
              key={item.id}
              className={selected?.id === item.id ? 'queue-item selected' : 'queue-item'}
              onClick={() => {
                setSelectedId(item.id)
                setPriority(item.priority)
                setDepartment(item.department)
              }}
            >
              <div>
                <strong>{item.reference}</strong>
                <span>{item.category}</span>
              </div>
              <span className={`priority priority-${item.priority.toLowerCase()}`}>{item.priority}</span>
            </button>
          ))}
        </div>

        {selected && (
          <div className="panel detail-panel">
            <div className="card-top">
              <span className="status status-in-review">{selected.status}</span>
              <span>{selected.reference}</span>
            </div>
            <h3>{selected.category}</h3>
            <p>{selected.description}</p>
            <div className="detail-grid">
              <div>
                <span>Zone</span>
                <strong>{selected.zone}</strong>
              </div>
              <div>
                <span>Address</span>
                <strong>{selected.address}</strong>
              </div>
            </div>
            <label>
              Priority
              <select value={priority} onChange={(event) => setPriority(event.target.value as Priority)}>
                <option>Critical</option>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </label>
            <label>
              Department
              <select value={department} onChange={(event) => setDepartment(event.target.value)}>
                {departments.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <button className="primary-button" onClick={assign}>
              <Route size={18} />
              Assign complaint
            </button>
            {message && <div className="notice-message">{message}</div>}
          </div>
        )}

        <div className="panel duplicate-panel">
          <div className="panel-heading">
            <AlertTriangle size={20} />
            <div>
              <strong>Duplicate check</strong>
              <span>Same category + nearby location</span>
            </div>
          </div>
          {duplicates.length ? (
            duplicates.map((item) => (
              <div className="duplicate-item" key={item.id}>
                <div>
                  <strong>{item.reference}</strong>
                  <span>{item.category}</span>
                  <small>{item.status}</small>
                </div>
                <button onClick={() => linkDuplicate(item)}>
                  <Link2 size={16} />
                  Link
                </button>
              </div>
            ))
          ) : (
            <div className="empty-state">
              <CheckIcon />
              <strong>No duplicate candidate</strong>
              <span>This complaint is not close to another report in the same category.</span>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

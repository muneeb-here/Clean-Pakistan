import { useMemo, useState } from 'react'
import { Camera, CheckCircle2, MapPin, Upload } from 'lucide-react'
import MapView from '../../components/MapView'
import { categories, zones } from '../../data'
import type { Complaint, Priority } from '../../types'

interface CitizenModuleProps {
  complaints: Complaint[]
  onAddComplaint: (complaint: Complaint) => void
}

export default function CitizenModule({ complaints, onAddComplaint }: CitizenModuleProps) {
  const [view, setView] = useState<'report' | 'reports'>('report')
  const [category, setCategory] = useState(categories[0])
  const [description, setDescription] = useState('')
  const [zone, setZone] = useState(zones[0])
  const [address, setAddress] = useState('')
  const [selected, setSelected] = useState({ lat: 24.919, lng: 67.110 })
  const [image, setImage] = useState<string>()
  const [message, setMessage] = useState('')

  const recent = useMemo(
    () => complaints.filter((item) => item.reference.startsWith('CP-2026')).slice(0, 5),
    [complaints],
  )

  function submit(event: React.FormEvent) {
    event.preventDefault()
    if (!description.trim() || !address.trim()) {
      setMessage('Please add a description and address.')
      return
    }
    const count = complaints.length + 1
    const reference = `CP-2026-${String(count).padStart(3, '0')}`
    const priority: Priority = category === 'Open manhole' ? 'Critical' : 'Medium'
    const now = new Date()
    onAddComplaint({
      id: `cp-${Date.now()}`,
      reference,
      category,
      description: description.trim(),
      zone,
      address: address.trim(),
      lat: selected.lat,
      lng: selected.lng,
      status: 'Submitted',
      priority,
      department:
        category === 'Pothole / damaged road'
          ? 'Roads & Infrastructure'
          : category === 'Streetlight outage'
            ? 'Electrical / Street Lighting'
            : 'Municipal Services',
      createdAt: now.toISOString(),
      image,
      timeline: [{ label: 'Complaint submitted', date: now.toLocaleString() }],
    })
    setDescription('')
    setAddress('')
    setImage(undefined)
    setMessage(`Complaint submitted — ${reference}`)
  }

  function handleImage(file?: File) {
    if (!file) return
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setMessage('Only JPG, PNG or WebP images are accepted.')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setMessage('Image must be smaller than 5 MB.')
      return
    }
    const reader = new FileReader()
    reader.onload = () => setImage(String(reader.result))
    reader.readAsDataURL(file)
  }

  return (
    <section className="module">
      <div className="module-title">
        <div>
          <span className="eyebrow">Module 1 · Citizen reporting</span>
          <h2>Report a civic issue</h2>
          <p>Submit a photo, pin the location and follow the status.</p>
        </div>
        <div className="segmented">
          <button className={view === 'report' ? 'active' : ''} onClick={() => setView('report')}>
            Report
          </button>
          <button className={view === 'reports' ? 'active' : ''} onClick={() => setView('reports')}>
            My reports
          </button>
        </div>
      </div>

      {view === 'report' ? (
        <div className="report-layout">
          <form className="panel form-panel" onSubmit={submit}>
            <label>
              Category
              <select value={category} onChange={(event) => setCategory(event.target.value)}>
                {categories.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label>
              What is the problem?
              <textarea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Describe the issue in one or two sentences"
                rows={4}
              />
            </label>
            <div className="form-grid">
              <label>
                Zone
                <select value={zone} onChange={(event) => setZone(event.target.value)}>
                  {zones.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
              <label>
                Nearby address
                <input
                  value={address}
                  onChange={(event) => setAddress(event.target.value)}
                  placeholder="Street or landmark"
                />
              </label>
            </div>
            <label className="upload-box">
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(event) => handleImage(event.target.files?.[0])}
              />
              {image ? (
                <img src={image} alt="Selected complaint" />
              ) : (
                <>
                  <Camera size={26} />
                  <strong>Add a photo</strong>
                  <span>JPG, PNG or WebP · max 5 MB</span>
                </>
              )}
            </label>
            <div className="privacy-note">
              <CheckCircle2 size={18} />
              Your exact address is not shown on the public map.
            </div>
            {message && <div className="notice-message">{message}</div>}
            <button className="primary-button" type="submit">
              <Upload size={18} />
              Submit complaint
            </button>
          </form>
          <div className="panel map-panel">
            <div className="panel-heading">
              <MapPin size={20} />
              <div>
                <strong>Pin the location</strong>
                <span>Click the map to move the marker</span>
              </div>
            </div>
            <MapView selected={selected} onPick={(lat, lng) => setSelected({ lat, lng })} />
            <div className="coordinates">
              {selected.lat.toFixed(5)}, {selected.lng.toFixed(5)}
            </div>
          </div>
        </div>
      ) : (
        <div className="reports-grid">
          {recent.map((complaint) => (
            <article className="panel report-card" key={complaint.id}>
              <div className="card-top">
                <span className={`status status-${complaint.status.replace(' ', '-').toLowerCase()}`}>
                  {complaint.status}
                </span>
                <span>{complaint.reference}</span>
              </div>
              <h3>{complaint.category}</h3>
              <p>{complaint.description}</p>
              <div className="timeline">
                {complaint.timeline.map((item) => (
                  <div key={`${item.label}-${item.date}`}>
                    <span />
                    <div>
                      <strong>{item.label}</strong>
                      <small>{item.date}</small>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

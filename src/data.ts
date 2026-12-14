import type { Complaint, Notice } from './types'

export const categories = [
  'Garbage / waste',
  'Street cleaning',
  'Pothole / damaged road',
  'Streetlight outage',
  'Water leakage',
  'Open manhole',
  'Park / tree',
  'Public building',
]

export const departments = [
  'Waste Management',
  'Sanitation',
  'Roads & Infrastructure',
  'Electrical / Street Lighting',
  'Water & Sewerage',
  'Parks & Horticulture',
  'Municipal Services',
]

export const zones = [
  'Central Karachi',
  'North Nazimabad',
  'Gulshan-e-Iqbal',
  'Clifton',
  'Malir',
  'Korangi',
  'Saddar',
  'Lyari',
]

export const seedComplaints: Complaint[] = [
  {
    id: 'cp-001',
    reference: 'CP-2026-001',
    category: 'Garbage / waste',
    description: 'Garbage has been collected beside the community park entrance.',
    zone: 'Gulshan-e-Iqbal',
    address: 'Near Block 4 community park',
    lat: 24.919,
    lng: 67.110,
    status: 'In progress',
    priority: 'High',
    department: 'Waste Management',
    createdAt: '2026-12-13T09:30:00Z',
    timeline: [
      { label: 'Complaint submitted', date: '13 Dec, 9:30 AM' },
      { label: 'Assigned to Waste Management', date: '13 Dec, 11:10 AM' },
      { label: 'Field team started work', date: '14 Dec, 8:45 AM' },
    ],
  },
  {
    id: 'cp-002',
    reference: 'CP-2026-002',
    category: 'Streetlight outage',
    description: 'Three streetlights are not working near the main crossing.',
    zone: 'North Nazimabad',
    address: 'Main crossing, Block H',
    lat: 24.944,
    lng: 67.039,
    status: 'Submitted',
    priority: 'Medium',
    department: 'Electrical / Street Lighting',
    createdAt: '2026-12-14T14:20:00Z',
    timeline: [{ label: 'Complaint submitted', date: '14 Dec, 2:20 PM' }],
  },
  {
    id: 'cp-003',
    reference: 'CP-2026-003',
    category: 'Pothole / damaged road',
    description: 'Large pothole causing traffic slowdown on the service road.',
    zone: 'Clifton',
    address: 'Service road near Sea View',
    lat: 24.812,
    lng: 67.029,
    status: 'Resolved',
    priority: 'Medium',
    department: 'Roads & Infrastructure',
    createdAt: '2026-12-10T07:15:00Z',
    timeline: [
      { label: 'Complaint submitted', date: '10 Dec, 7:15 AM' },
      { label: 'Assigned to Roads & Infrastructure', date: '10 Dec, 9:00 AM' },
      { label: 'Repair completed and verified', date: '12 Dec, 4:30 PM' },
    ],
  },
]

export const seedNotices: Notice[] = [
  {
    id: 'notice-1',
    title: 'Scheduled waste collection',
    body: 'Waste collection teams will operate in Gulshan-e-Iqbal from 8 AM to 2 PM.',
    date: '14 Dec 2026',
  },
  {
    id: 'notice-2',
    title: 'Road maintenance advisory',
    body: 'Temporary traffic diversion near Clifton service road until repair work is complete.',
    date: '13 Dec 2026',
    urgent: true,
  },
]

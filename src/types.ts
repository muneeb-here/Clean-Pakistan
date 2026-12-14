export type Role = 'citizen' | 'dispatcher' | 'officer'
export type Status = 'Submitted' | 'In review' | 'Assigned' | 'In progress' | 'Resolved'
export type Priority = 'Critical' | 'High' | 'Medium' | 'Low'

export interface Complaint {
  id: string
  reference: string
  category: string
  description: string
  zone: string
  address: string
  lat: number
  lng: number
  status: Status
  priority: Priority
  department: string
  createdAt: string
  image?: string
  timeline: Array<{ label: string; date: string }>
  duplicateOf?: string
}

export interface Notice {
  id: string
  title: string
  body: string
  date: string
  urgent?: boolean
}

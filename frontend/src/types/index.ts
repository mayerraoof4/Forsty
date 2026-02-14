export interface User {
  id: number
  email: string
  full_name: string
  role: 'applicant' | 'hr'
  created_at?: string
}

export interface Job {
  id: number
  title: string
  description: string
  requirements: string
  location: string
  salary_range: string
  status: 'active' | 'closed'
  created_by: number
  created_at: string
}

export interface Application {
  id: number
  job_id: number
  applicant_id: number | null
  full_name: string
  email: string
  phone: string
  resume_path: string
  gemini_file_id: string | null
  ai_score: number | null
  ai_feedback: string | null
  status: 'pending' | 'evaluating' | 'rejected' | 'under_review' | 'accepted'
  created_at: string
  evaluated_at: string | null
}

export interface ApplicationWithJob extends Application {
  job?: { title: string; location: string } | null
}

export interface HRStats {
  total_applications: number
  pending: number
  evaluating: number
  under_review: number
  accepted: number
  rejected: number
  total_jobs: number
  active_jobs: number
  average_ai_score: number | null
}

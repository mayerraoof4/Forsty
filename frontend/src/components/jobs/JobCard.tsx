import { Link } from 'react-router-dom'
import type { Job } from '../../types'

export default function JobCard({ job }: { job: Job }) {
  return (
    <Link
      to={`/jobs/${job.id}`}
      className="block rounded-lg border border-gray-200 bg-white p-4 shadow-sm hover:border-indigo-300 hover:shadow-md transition-shadow"
    >
      <h2 className="font-semibold text-gray-900">{job.title}</h2>
      <p className="mt-1 text-sm text-gray-500">{job.location}</p>
      <p className="mt-1 text-sm text-gray-600">{job.salary_range}</p>
    </Link>
  )
}

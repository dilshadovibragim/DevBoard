import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
import EmptyState from '../components/ui/EmptyState.jsx'
import { usePageTitle } from '../hooks/usePageTitle.js'

export default function NotFoundPage() {
  usePageTitle('Page not found')
  return (
    <EmptyState icon={Compass} title="Page not found" action={<Link to="/" className="btn btn--primary">Back to dashboard</Link>}>
      That page does not exist. Use the navigation to get back on track.
    </EmptyState>
  )
}

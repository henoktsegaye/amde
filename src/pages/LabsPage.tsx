import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom'
import { SecurityLab } from "../components/SecurityLab"
import { isSecurityLab, isLab, labs, labSource } from '../data/labs'
import './LabsPage.css'

export function LabsPage() {
  const { labId } = useParams()
  const { state } = useLocation()
  const navigate = useNavigate()
  const lesson = state?.lesson
  if (!labId) return (
    <div className="labs-scroll">
      <div className="labs-catalog">
        <h1>Simulation labs</h1>
        <p>Send a request, step through each decision and see how the system responds.</p>
        <div className="labs-list">
          {Object.entries(labs).map(([id, { title, description, icon: Icon }]) => (
            <Link key={id} to={`/labs/${id}`} className="lab-card">
              <Icon size={23} aria-hidden="true" />
              <div><h2>{title}</h2><p>{description}</p></div>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
  if (!isLab(labId)) return <Navigate replace to="/labs" />

  return (
    <div className="lab-view">
      <div className="lab-toolbar">
        <Link to={lesson || '/labs'}><ArrowLeft size={17} />{lesson ? 'Back to lesson' : 'All labs'}</Link>
        <select aria-label="Choose simulation" value={labId} onChange={e => navigate('/labs/' + e.target.value, { state })}>
          {Object.entries(labs).map(([id, lab]) => <option key={id} value={id}>{lab.title}</option>)}
        </select>
      </div>
      {isSecurityLab(labId) ? <SecurityLab key={labId} id={labId} /> : <iframe key={labId} title={labs[labId].title} src={labSource(labId)} onLoad={event => {
        const doc = event.currentTarget.contentDocument
        if (!doc) return
        doc.body.classList.add('embedded')
        for (const anchor of doc.querySelectorAll<HTMLAnchorElement>('a[href]')) {
          const url = new URL(anchor.href)
          if (url.origin !== location.origin) {
            anchor.target = '_blank'
            anchor.rel = 'noreferrer'
            continue
          }
          if (anchor.getAttribute('href')?.startsWith('#')) continue
          const dest = Object.keys(labs).filter(isLab).find(id => labSource(id) === url.pathname + url.search)
          if (!dest) continue
          anchor.href = '/labs/' + dest
          anchor.target = '_top'
          anchor.onclick = e => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
            e.preventDefault()
            navigate('/labs/' + dest, { state })
          }
        }
      }} />}
    </div>
  )
}

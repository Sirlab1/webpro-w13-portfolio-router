import { Link } from 'react-router-dom'
import { projects } from '../data'

export default function Projects() {
  return (
    <>
      <h1>Projects</h1>
      <div className="grid">
        {projects.map(p => (
          <div className="card" key={p.id}>
            <h3>{p.title}</h3>
            <p>{p.tech}</p>
            <Link to={`/projects/${p.id}`}>View details</Link>
          </div>
        ))}
      </div>
    </>
  )
}

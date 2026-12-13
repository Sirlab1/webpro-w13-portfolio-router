import { useParams, useNavigate, Link } from 'react-router-dom'
import { projects } from '../data'

export default function ProjectDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const project = projects.find(p => p.id === id)

  if (!project) return <p>Project not found. <Link to="/projects">Back</Link></p>

  return (
    <article>
      <button onClick={() => navigate(-1)}>← Back</button>
      <h1>{project.title}</h1>
      <p><strong>Tech:</strong> {project.tech}</p>
      <p>{project.description}</p>
    </article>
  )
}

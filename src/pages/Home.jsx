import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../data'

const roles = ['Web Developer', 'React Learner', 'Problem Solver', 'Gachon University Student']

function useTyping(words) {
  const [text, setText] = useState('')
  const [i, setI] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[i % words.length]
    const delay = deleting ? 50 : 100
    const timer = setTimeout(() => {
      if (!deleting) {
        setText(word.slice(0, text.length + 1))
        if (text.length + 1 === word.length) setTimeout(() => setDeleting(true), 1200)
      } else {
        setText(word.slice(0, text.length - 1))
        if (text.length - 1 === 0) { setDeleting(false); setI(i + 1) }
      }
    }, delay)
    return () => clearTimeout(timer)
  }, [text, deleting, i, words])

  return text
}

export default function Home() {
  const typed = useTyping(roles)
  const techCount = new Set(projects.flatMap(p => p.tech.split(' + '))).size

  return (
    <>
      <section className="hero">
        <div className="hello">Hello, I'm satkar</div>
        <h1><span className="gradient-text">khadka satkar </span></h1>
        <h2 style={{ marginTop: 0 }}>
          {typed}<span className="cursor">&nbsp;</span>
        </h2>
        <p className="lead">
          I build responsive, interactive websites with HTML, CSS, JavaScript and React.
          This portfolio is a single page app made with React Router, with no page reloads
          between pages.
        </p>
        <div className="actions">
          <Link to="/projects" className="btn">View my projects</Link>
          <Link to="/contact" className="btn ghost">Contact me</Link>
        </div>
      </section>

      <section className="stats">
        <div className="stat"><div className="num">{projects.length}</div><div className="label">Projects built</div></div>
        <div className="stat"><div className="num">{techCount}</div><div className="label">Technologies used</div></div>
        <div className="stat"><div className="num">1+</div><div className="label">Years coding</div></div>
      </section>

      <p className="muted">
        This semester in Web Programming I have built a shopping cart, a weather dashboard
        and a filterable project gallery, and now a multi-page app with React Router.
      </p>
    </>
  )
}

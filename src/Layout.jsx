import { NavLink, Outlet, useLocation } from 'react-router-dom'

const linkClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')

export default function Layout() {
  const location = useLocation()

  return (
    <div className="app">
      <div className="bg">
        <div className="blob b1"></div>
        <div className="blob b2"></div>
        <div className="blob b3"></div>
      </div>

      <nav className="nav">
        <NavLink to="/" end className={linkClass}>Home</NavLink>
        <NavLink to="/about" className={linkClass}>About</NavLink>
        <NavLink to="/projects" className={linkClass}>Projects</NavLink>
        <NavLink to="/contact" className={linkClass}>Contact</NavLink>
      </nav>

      {/* key makes the fade-in animation replay on every page change */}
      <main className="main" key={location.pathname}>
        <Outlet />
      </main>

      <footer className="footer">© 2026 My Portfolio · Built with React Router</footer>
    </div>
  )
}

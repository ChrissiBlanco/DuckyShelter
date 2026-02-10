import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="header">
      <nav className="nav">
        <Link to="/" className="logo">Haven Shelter</Link>
        <ul className="nav-links">
          <li><Link to="/#adoption" className="nav-link">Adoption</Link></li>
          <li><Link to="/#volunteer" className="nav-link">Volunteer</Link></li>
          <li><Link to="/#contact" className="nav-link">Contact</Link></li>
          <li><Link to="/donate" className="btn btn-primary nav-donate-btn">Donate</Link></li>
        </ul>
      </nav>
    </header>
  )
}

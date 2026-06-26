 import React from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = React.useState(false)
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        <span>SkillPath<span className="gradient-text"> AI</span></span>
      </Link>
      <div className={`navbar-links ${menuOpen ? 'active' : ''} `}>
        <NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '')}>Home</NavLink>
        <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>About</NavLink>
        <NavLink to="/contact" className={({isActive}) => (isActive ? 'active' : '')}>Contact</NavLink>
        <Link to="/login" className="nav-btn-login">Login</Link>
        <Link to="/register" className="nav-btn-signup">Get Started</Link>
      </div>
      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? '✖' : '☰ '}
      </button> 
    </nav>
  )
}

export default Navbar
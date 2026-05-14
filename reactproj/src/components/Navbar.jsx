import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar bg-dark navbar-dark">
      <div className="container">

        <Link className="navbar-brand" to="/">MyApp</Link>

        <ul className="navbar-nav d-flex flex-row gap-3">

          <li className="nav-item">
            <Link className="nav-link" to="/">Home</Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/About">About</Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/Login">Login</Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/Registered">Registered</Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/Contact">Contact</Link>
          </li>

        </ul>

      </div>
    </nav>
  )
}

export default Navbar
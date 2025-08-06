import React from 'react'
import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <div>
     <nav
            className="navbar navbar-expand-sm navbar-light bg-light"
        >
            <div className="container">
                <NavLink className="navbar-brand" to="/">Navbar</NavLink>
                <button
                    className="navbar-toggler d-lg-none"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapsibleNavId"
                    aria-controls="collapsibleNavId"
                    aria-expanded="false"
                    aria-label="Toggle navigation"  
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="collapsibleNavId">
                    <ul className="navbar-nav me-auto mt-2 mt-lg-0">
                        <li className="nav-item">
                            <NavLink className="nav-link active" to="/Home" aria-current="page"
                                >Home
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/about">About</NavLink>
                        </li>
                          <li className="nav-item">
                            <NavLink className="nav-link" to="/users">Users</NavLink>
                        </li>
                         <li className="nav-item">
                            <NavLink className="nav-link" to="/enquiry">Enquiry</NavLink>
                        </li>
                    </ul>
                  
                </div>
            </div>
        </nav>
        
      
    </div>
  )
}

export default Navbar

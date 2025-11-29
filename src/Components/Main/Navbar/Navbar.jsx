import React from 'react'
import "./main.scss"

import { NavLink } from 'react-router-dom'
import { FaBell, FaSearch } from 'react-icons/fa'

const Navbar = () => {
    return (
        <nav>
            <div className="logo">
                <img src="/public/img/Logo.png" alt="" />
            </div>
            <ul>
                <li><NavLink to={"/"}>Home</NavLink></li>
                <li><NavLink to={"/movies"}>Movies</NavLink></li>
                <li><NavLink to={"/support"}>Support</NavLink></li>
                <li><NavLink to={"/sobscription"}>Sobscription</NavLink></li>
                <button>Logout</button>
            </ul>
            <div className="icon">
                <div className="search">
                <FaSearch />

                </div>
                <FaBell />

            </div>
        </nav>
    )
}

export default Navbar
// Navigate the pages

import { NavLink, Link } from "react-router-dom";
import medilogo from "../assets/images/medilogo.avif"; 
import "./Navbar.css";

export default function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-4">

            {/* Brand */}
            <NavLink className="navbar-brand d-flex align-items-center gap-2 fst-italic" to="/">
                <img
                    src={medilogo}
                    alt="MediCare Logo"
                    width="45"
                    height="45"
                    className="rounded-circle"
                />
                MediCare
            </NavLink>

            {/* Hamburger */}
            <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#nav"
            >
                <span className="navbar-toggler-icon"></span>
            </button>

            {/* Links */}
            <div className="collapse navbar-collapse" id="nav">
                <ul className="navbar-nav mx-auto gap-3">
                    <li className="nav-item">
                        <NavLink className="nav-link nav-underline fw-bold" to="/">Home</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link nav-underline fw-bold" to="/about">About</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link nav-underline fw-bold" to="/departments">Departments</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link nav-underline fw-bold" to="/services">Services</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link nav-underline fw-bold" to="/contact">Contact</NavLink>
                    </li>
                </ul>

                {/* Appointment Button */}
                <Link to="/appointment" className="btn btn-outline-light fw-semibold">
                    Get Appointment
                </Link>
            </div>
        </nav>
    );
}


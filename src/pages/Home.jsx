// Home page

import { useState } from "react";
import doctors from "../data/doctors";
import DoctorCard from "../components/DoctorCard";
import SearchBar from "../components/SearchBar";
import { Link } from "react-router-dom";

import homebanner from "../assets/images/homebanner.jpg";

export default function Home() {
    const [search, setSearch] = useState("");
    const [specialty, setSpecialty] = useState("");

    const filteredDoctors = doctors.filter((doc) =>
        doc.name.toLowerCase().includes(search.toLowerCase()) &&
        (specialty === "" || doc.specialty === specialty)
    );

    return (
        <>
            {/* Hero Banner */}
            <div
                className="home-banner d-flex align-items-center justify-content-center text-white text-center"
                style={{
                    backgroundImage: `
        linear-gradient(
            rgba(0, 0, 0, 0.55),
            rgba(0, 0, 0, 0.55)
        ),
        url(${homebanner})
    `,
                    height: "69vh",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}

            >
                <div className="bg-dark bg-opacity-50 p-4 rounded-4">
                    <h1 className="fw-bold display-4 text-info">Your Health, Our Priority</h1>
                    <h5 className="fw-light">
                        Find trusted doctors & quality healthcare services
                    </h5>
                </div>
            </div>

            {/* Doctor Search Section */}
            <div className="container py-5">
                <h2 className="text-center mb-4 text-decoration-underline">Find a Doctor</h2>

                <SearchBar
                    search={search}
                    setSearch={setSearch}
                    specialty={specialty}
                    setSpecialty={setSpecialty}
                />

                <div className="row">
                    {filteredDoctors.map(doc => (
                        <DoctorCard key={doc.id} doctor={doc} />
                    ))}
                </div>
            </div>

            {/* MediCard Section */}
            <div className="container py-5">
                <div className="row align-items-center bg-light rounded-4 shadow-sm p-4 p-md-5">

                    {/* Left Content */}
                    <div className="col-md-6 mb-4 mb-md-0">
                        <h2 className="fw-bold text-success">MediCard – Smart Healthcare Access</h2>
                        <p className="text-muted mt-3">
                            MediCard provides easy, cashless access to quality healthcare services
                            across our network of trusted doctors and hospitals.
                        </p>

                        <ul className="list-unstyled mt-4">
                            <li className="mb-2">
                                <i className="bi bi-check-circle-fill text-success me-2"></i>
                                Cashless consultations & treatments
                            </li>
                            <li className="mb-2">
                                <i className="bi bi-check-circle-fill text-success me-2"></i>
                                Accepted by top specialists & hospitals
                            </li>
                            <li className="mb-2">
                                <i className="bi bi-check-circle-fill text-success me-2"></i>
                                Easy claim & instant approvals
                            </li>
                            <li className="mb-2">
                                <i className="bi bi-check-circle-fill text-success me-2"></i>
                                Affordable healthcare plans
                            </li>
                        </ul>

                        <Link to="/about" className="btn btn-success mt-3 px-4">
                            Learn More
                        </Link>
                    </div>

                    {/* Right Visual */}
                    <div className="col-md-6 text-center">
                        <div className="bg-success bg-opacity-10 p-5 rounded-4">
                            <i className="bi bi-heart-pulse-fill text-success display-1"></i>
                            <h5 className="mt-3 fw-semibold">Your Health Card</h5>
                            <p className="text-muted mb-0">
                                One card. Multiple healthcare benefits.
                            </p>
                        </div>
                    </div>

                </div>
            </div>

        </>
    );
}

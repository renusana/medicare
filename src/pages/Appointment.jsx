// Appointment page

import { useState } from "react";
import appointmentimg from "../assets/images/appointmentimg.jpg";

export default function Appointment() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        specialty: "",
        date: ""
    });

    const [submitted, setSubmitted] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [submittedName, setSubmittedName] = useState("");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);

        if (
            formData.name &&
            formData.email &&
            formData.specialty &&
            formData.date
        ) {
            setShowModal(true);
            setTimeout(() => setShowModal(false), 3000);

            setFormData({
                name: "",
                email: "",
                specialty: "",
                date: ""
            });
            setSubmitted(false);
        }
    };

    return (
        <>
            <div className="container py-5">
                <h3 className="text-center mb-5 text-decoration-underline">Book Appointment</h3>

                <div className="row align-items-center">

                    {/* LEFT: Booking Form */}
                    <div className="col-md-6">
                        <form
                            className="card p-4 shadow-sm"
                            onSubmit={handleSubmit}
                            noValidate
                        >
                            {/* Name */}
                            <div className="input-group mb-3">
                                <span className="input-group-text">
                                    <i className="bi bi-person-fill"></i>
                                </span>
                                <input
                                    type="text"
                                    className={`form-control ${submitted && !formData.name ? "is-invalid" : ""
                                        }`}
                                    placeholder="Patient Name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                                <div className="invalid-feedback">
                                    Patient name is required
                                </div>
                            </div>

                            {/* Email */}
                            <div className="input-group mb-3">
                                <span className="input-group-text">
                                    <i className="bi bi-envelope-fill"></i>
                                </span>
                                <input
                                    type="email"
                                    className={`form-control ${submitted && !formData.email ? "is-invalid" : ""
                                        }`}
                                    placeholder="Email Address"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                                <div className="invalid-feedback">
                                    Valid email is required
                                </div>
                            </div>

                            {/* Specialty */}
                            <div className="input-group mb-3">
                                <span className="input-group-text">
                                    <i className="bi bi-heart-pulse-fill"></i>
                                </span>

                                <select
                                    className={`form-select ${submitted && !formData.specialty ? "is-invalid" : ""
                                        }`}
                                    name="specialty"
                                    value={formData.specialty}
                                    onChange={handleChange}
                                >
                                    <option value="">Select Specialty</option>
                                    <option value="Cardiology">Cardiology</option>
                                    <option value="Neurology">Neurology</option>
                                    <option value="Orthopedics">Orthopedics</option>
                                    <option value="Dermatology">Dermatology</option>
                                    <option value="Pediatrics">Pediatrics</option>
                                    <option value="Gynecology">Gynecology</option>
                                </select>

                                <div className="invalid-feedback">
                                    Specialty is required
                                </div>
                            </div>

                            {/* Date */}
                            <div className="input-group mb-4">
                                <span className="input-group-text">
                                    <i className="bi bi-calendar-event-fill"></i>
                                </span>
                                <input
                                    type="date"
                                    min={new Date().toISOString().split("T")[0]}
                                    className={`form-control ${submitted && !formData.date ? "is-invalid" : ""
                                        }`}
                                    name="date"
                                    value={formData.date}
                                    onChange={handleChange}
                                />

                                <div className="invalid-feedback">
                                    Appointment date is required
                                </div>
                            </div>

                            <button className="btn btn-primary w-100">
                                <i className="bi bi-check-circle-fill me-2"></i>
                                Submit Appointment
                            </button>
                        </form>
                    </div>

                    {/* RIGHT: Image */}
                    <div className="col-md-6 text-center">
                        <img
                            src={appointmentimg}
                            alt="Doctor appointment"
                            className="img-fluid rounded-4 shadow-sm"
                        />
                    </div>
                </div>
            </div>

            {showModal && (
                <div
                    className="modal fade show d-block"
                    tabIndex="-1"
                    onClick={() => setShowModal(false)}
                    style={{ backgroundColor: "rgba(0,0,0,0.5)" }} // optional soft overlay
                >
                    <div
                        className="modal-dialog modal-dialog-centered"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="modal-content">
                            <div className="modal-header bg-success text-white">
                                <h5 className="modal-title">
                                    Appointment Booked 🎉
                                </h5>
                                <button
                                    type="button"
                                    className="btn-close btn-close-white"
                                    onClick={() => setShowModal(false)}
                                ></button>
                            </div>

                            <div className="modal-body text-center">
                                <i className="bi bi-check-circle-fill text-success fs-1"></i>
                                <p className="mt-3">
                                    Appointment for <strong>{submittedName}</strong> has been
                                    successfully submitted.
                                </p>
                            </div>

                            <div className="modal-footer">
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => setShowModal(false)}
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

        </>
    );
}

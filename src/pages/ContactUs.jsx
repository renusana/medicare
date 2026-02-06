// Contact us page

import { useState } from "react";
import contactbanner from "../assets/images/contactbanner.avif";
import contactimg from "../assets/images/contactimg.webp";

export default function ContactUs() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });

    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);

        if (formData.name && formData.email && formData.message) {
            alert("Message sent successfully 🎉🎉🌟");
            setFormData({ name: "", email: "", message: "" });
            setSubmitted(false);
        }
    };

    return (
        <>
            {/* Banner Section */}
            <div
                className="d-flex align-items-center justify-content-center text-white"
                style={{
                    backgroundImage: `
                        linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)),
                        url(${contactbanner})
                    `,
                    height: "60vh",
                    backgroundSize: "cover",
                    backgroundPosition: "center"
                }}
            >
                <h1 className="fw-bold">Contact Us</h1>
            </div>

            {/* Contact Section */}
            <div className="container mt-5 rounded-4 shadow-sm p-5">
                <div className="row align-items-center">

                    {/* Image Column */}
                    <div className="col-md-4 mb-4 text-center">
                        <img
                            src={contactimg}
                            alt="Contact support"
                            className="img-fluid rounded-4 shadow-sm"
                        />
                    </div>

                    {/* Get in Touch */}
                    <div className="col-md-3 mb-4">
                        <h4 className="mb-3">Get in Touch</h4>

                        <p>
                            <i className="bi bi-envelope-fill text-primary me-2"></i>
                            support@medicare.com
                        </p>

                        <p>
                            <i className="bi bi-telephone-fill text-primary me-2"></i>
                            +91 98765 43210
                        </p>

                        <p>
                            <i className="bi bi-geo-alt-fill text-primary me-2"></i>
                            Hyderabad, India
                        </p>
                    </div>

                    {/* Contact Form */}
                    <div className="col-md-5">
                        <form
                            className="card shadow-sm p-4 bg-success-subtle"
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
                                    placeholder="Your Name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                                <div className="invalid-feedback">
                                    Name is required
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
                                    placeholder="Your Email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                                <div className="invalid-feedback">
                                    Valid email is required
                                </div>
                            </div>

                            {/* Message */}
                            <div className="input-group mb-3">
                                <span className="input-group-text">
                                    <i className="bi bi-chat-left-text-fill"></i>
                                </span>
                                <textarea
                                    className={`form-control ${submitted && !formData.message ? "is-invalid" : ""
                                        }`}
                                    placeholder="Your Message"
                                    rows="4"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                ></textarea>
                                <div className="invalid-feedback">
                                    Message cannot be empty
                                </div>
                            </div>

                            <button className="btn btn-primary w-100">
                                <i className="bi bi-send-fill me-2"></i>
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>

            </div>
        </>
    );
}


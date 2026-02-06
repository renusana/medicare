// About page

import aboutbanner from "../assets/images/aboutbanner.avif";
import aboutimg from "../assets/images/aboutimg.jpg";

export default function About() {
    return (
        <>
            {/* Banner Section */}
            <div
                className="d-flex align-items-center justify-content-center text-white text-center"
                style={{
                    backgroundImage: `
                        linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.6)),
                        url(${aboutbanner})
                    `,
                    height: "60vh",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            >
                <div>
                    <h1 className="fw-bold display-4 text-info">About MediCare</h1>
                    <p className="fw-light fs-5">
                        Caring for life. Healing with compassion.
                    </p>
                </div>
            </div>

            {/* About Text Content */}
            <div className="container py-5">
                <h2 className="text-center mb-4">About Us</h2>

                <p className="text-center text-muted mb-4">
                    MediCare is a trusted healthcare provider offering world-class medical
                    services with experienced doctors and modern facilities.
                </p>

                <div className="row mt-5">
                    <div className="col-md-4">
                        <div className="card shadow-sm p-4 text-center h-100 bg-info-subtle">
                            <i className="bi bi-bullseye text-success display-5 mb-3"></i>
                            <h5>Our Mission</h5>
                            <p>
                                To provide affordable and quality healthcare services for everyone.
                            </p>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card shadow-sm p-4 text-center h-100 bg-info-subtle">
                            <i className="bi bi-eye text-primary display-5 mb-3"></i>
                            <h5>Our Vision</h5>
                            <p>
                                To become a leading healthcare platform with patient-first care.
                            </p>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card shadow-sm p-4 text-center h-100 bg-info-subtle">
                            <i className="bi bi-heart-fill text-danger display-5 mb-3"></i>
                            <h5>Our Values</h5>
                            <p>
                                Compassion, Trust, Innovation, and Excellence.
                            </p>
                        </div>
                    </div>
                </div>

            </div>

            {/* Image + Text Section */}
            <div className="container py-5">
                <div className="row align-items-center">
                    {/* Left Image */}
                    <div className="col-md-6 mb-4 mb-md-0">
                        <img
                            src={aboutimg}
                            alt="Healthcare Team"
                            className="img-fluid rounded-4 shadow-sm"
                        />
                    </div>

                    {/* Right Content */}
                    <div className="col-md-6">
                        <h3 className="fw-bold text-success">
                            Trusted Healthcare Professionals
                        </h3>
                        <p className="text-muted mt-3">
                            Our team of highly qualified doctors and healthcare professionals
                            are committed to delivering personalized care using the latest
                            medical technologies.
                        </p>
                        <p className="text-muted">
                            We believe in a patient-centric approach, ensuring safety,
                            transparency, and excellence in every treatment.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}

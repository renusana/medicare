// Departments page

import cardio from "../assets/images/cardio.webp";
import dermo from "../assets/images/dermo.webp";
import neuro from "../assets/images/neuro.webp";
import ortho from "../assets/images/ortho.jpg";
import pedia from "../assets/images/pedia.jpg";
import gyno from "../assets/images/gyno.png";

export default function Departments() {
    const departments = [
        {
            name: "Cardiology",
            image: cardio,
            description: "Advanced heart care with modern diagnostic and treatment facilities."
        },
        {
            name: "Dermatology",
            image: dermo,
            description: "Comprehensive skin, hair, and cosmetic treatments."
        },
        {
            name: "Neurology",
            image: neuro,
            description: "Specialized care for brain, spine, and nervous system disorders."
        },
        {
            name: "Orthopedics",
            image: ortho,
            description: "Expert care for bones, joints, and musculoskeletal issues."
        },
        {
            name: "Pediatrics",
            image: pedia,
            description: "Compassionate healthcare for infants, children, and adolescents."
        },
        {
            name: "Gynecology",
            image: gyno,
            description: "Comprehensive women's health and maternity services."
        },
    ];

    return (
        <>
            {/* Departments Section */}
            <div className="container py-5">
                <h2 className="text-center mb-4 text-decoration-underline">Our Departments</h2>

                <div className="row">
                    {departments.map((dept, index) => (
                        <div className="col-md-4 mb-4" key={index}>
                            <div className="card shadow-sm h-100 border-0">
                                <img
                                    src={dept.image}
                                    alt={dept.name}
                                    className="card-img-top"
                                    style={{ height: "200px", objectFit: "cover" }}
                                />
                                <div className="card-body text-center">
                                    <h5 className="card-title">{dept.name}</h5>
                                    <p className="card-text text-muted">
                                        {dept.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* why choose us Section */}
            <div className="container py-5 bg-light rounded-4">
                <h3 className="text-center mb-4 fw-bold text-decoration-underline">
                    Why Choose Our Departments?
                </h3>

                <div className="row text-center">
                    <div className="col-md-4 mb-3">
                        <i className="bi bi-person-check-fill text-success display-5"></i>
                        <h6 className="mt-3">Expert Specialists</h6>
                        <p className="text-muted">
                            Highly experienced doctors across all specialties.
                        </p>
                    </div>

                    <div className="col-md-4 mb-3">
                        <i className="bi bi-hospital-fill text-primary display-5"></i>
                        <h6 className="mt-3">Modern Facilities</h6>
                        <p className="text-muted">
                            Equipped with advanced medical technology.
                        </p>
                    </div>

                    <div className="col-md-4 mb-3">
                        <i className="bi bi-heart-pulse-fill text-danger display-5"></i>
                        <h6 className="mt-3">Patient-Centered Care</h6>
                        <p className="text-muted">
                            Compassionate care focused on patient well-being.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}


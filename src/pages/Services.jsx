// Service page

import servicebanner from "../assets/images/servicebanner.avif";

export default function Services() {
    return (
        <>
            {/* Banner Image Only */}
            <div
                className="w-100"
                style={{
                    backgroundImage: `url(${servicebanner})`,
                    height: "70vh",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            >
            </div>

            {/* Services Cards */}
            <div className="container py-5">
                <h2 className="text-center mb-4 text-decoration-underline">What We Offer</h2>

                <div className="row">
                    <div className="col-md-4 mb-4">
                        <div className="card shadow-sm p-4 h-100 text-center">
                            <i className="bi bi-ambulance text-danger display-5 mb-3"></i>
                            <h5>24/7 Emergency Care</h5>
                            <p>
                                Immediate medical assistance with well-equipped emergency units.
                            </p>
                        </div>
                    </div>

                    <div className="col-md-4 mb-4">
                        <div className="card shadow-sm p-4 h-100 text-center">
                            <i className="bi bi-calendar-check text-success display-5 mb-3"></i>
                            <h5>Online Appointments</h5>
                            <p>
                                Book doctor appointments anytime, anywhere.
                            </p>
                        </div>
                    </div>

                    <div className="col-md-4 mb-4">
                        <div className="card shadow-sm p-4 h-100 text-center">
                            <i className="bi bi-clipboard2-pulse text-primary display-5 mb-3"></i>
                            <h5>Diagnostic Services</h5>
                            <p>
                                Advanced lab tests and accurate diagnostics.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Extra Section */}
            <div className="container py-5 bg-light rounded-4">
                <h3 className="text-center mb-4 fw-bold text-decoration-underline">
                    Why Choose Our Services?
                </h3>

                <div className="row text-center">
                    <div className="col-md-4 mb-3">
                        <i className="bi bi-person-heart text-success display-5"></i>
                        <h6 className="mt-3">Patient-First Care</h6>
                        <p className="text-muted">
                            Personalized care tailored to individual needs.
                        </p>
                    </div>

                    <div className="col-md-4 mb-3">
                        <i className="bi bi-shield-check text-primary display-5"></i>
                        <h6 className="mt-3">Safe & Secure</h6>
                        <p className="text-muted">
                            High standards of safety and hygiene.
                        </p>
                    </div>

                    <div className="col-md-4 mb-3">
                        <i className="bi bi-clock-history text-warning display-5"></i>
                        <h6 className="mt-3">Quick Response</h6>
                        <p className="text-muted">
                            Fast and reliable medical assistance.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}

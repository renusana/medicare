// Footer page

import medilogo from "../assets/images/medilogo.avif"; 

export default function Footer() {
    return (
        <footer className="bg-dark text-white mt-5">
            <div className="container py-4">
                <div className="row g-4">

                    {/* Brand */}
                    <div className="col-md-4">
                        <div className="d-flex align-items-center gap-2 mb-2">
                            <img
                                src={medilogo}
                                alt="MediCare Logo"
                                width="45"
                                height="45"
                                className="rounded-circle"
                            />
                            <h5 className="mb-0 fst-italic">MediCare</h5>
                        </div>
                        <p className="text-white">
                            Your trusted healthcare partner for quality medical services.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="col-md-4">
                        <h5 className="fw-semibold">Quick Links</h5>
                        <ul className="list-unstyled text-white">
                            <li>About</li>
                            <li>Departments</li>
                            <li>Services</li>
                            <li>Contact</li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="col-md-4">
                        <h5 className="fw-semibold">Contact</h5>

                        <p className="text-white mb-2">
                            <i className="bi bi-envelope-fill me-2"></i>
                            support@medicare.com
                        </p>

                        <p className="text-white mb-0">
                            <i className="bi bi-telephone-fill me-2"></i>
                            +91 98765 43210
                        </p>
                    </div>

                </div>

                <hr className="border-secondary" />

                <p className="text-center text-light mb-0">
                    © 2026 MediCare Healthcare. All rights reserved.
                </p>
            </div>
        </footer>
    );
}


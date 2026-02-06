// Doctor profile card

export default function DoctorCard({ doctor }) {
    return (
        <div className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm">
                <img src={doctor.image} className="card-img-top" alt={doctor.name} />
                <div className="card-body text-center">
                    <h5>{doctor.name}</h5>
                    <p className="text-muted">{doctor.specialty}</p>
                    <p>{doctor.experience} Experience</p>
                    <button className="btn btn-outline-primary btn-sm">
                        View Profile
                    </button>
                </div>
            </div>
        </div>
    );
}

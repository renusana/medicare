// Search by speciality

export default function SearchBar({ search, setSearch, specialty, setSpecialty }) {
    return (
        <div className="row mb-4">
            {/* Search Input */}
            <div className="col-md-6 mb-2 mb-md-0">
                <div className="input-group">
                    <span className="input-group-text bg-white">
                        <i className="bi bi-search text-secondary"></i>
                    </span>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search doctor name"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            {/* Dropdown Select */}
            <div className="col-md-6">
                <select
                    className="form-select"
                    value={specialty}
                    onChange={(e) => setSpecialty(e.target.value)}
                >
                    <option value="">All Specialties</option>
                    <option value="Cardiology">Cardiology</option>
                    <option value="Dermatology">Dermatology</option>
                    <option value="Orthopedics">Orthopedics</option>
                    <option value="Pediatrics">Pediatrics</option>
                    <option value="Neurology">Neurology</option>
                    <option value="Gynecology">Gynecology</option>
                </select>
            </div>
        </div>
    );
}

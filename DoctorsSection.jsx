


import { useMemo, useState } from "react";
import {
    ArrowUpRight,
    Search,
    Star,
    Video,
} from "lucide-react";

const doctors = [
    {
        id: 1,
        name: "Dr. Ananya Sharma",
        qualification: "BAMS, MD Ayurveda",
        specialty: "General Ayurveda",
        experience: 8,
        languages: ["English", "Hindi"],
        fee: 499,
        rating: 4.9,
        reviews: 124,
        image:
            "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600",
    },
    {
        id: 2,
        name: "Dr. Rohan Mehta",
        qualification: "BAMS, MD Panchakarma",
        specialty: "Digestive Health",
        experience: 10,
        languages: ["English", "Hindi", "Gujarati"],
        fee: 599,
        rating: 4.8,
        reviews: 98,
        image:
            "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600",
    },
    {
        id: 3,
        name: "Dr. Meera Patel",
        qualification: "BAMS, MS Prasuti Tantra",
        specialty: "Women's Health",
        experience: 7,
        languages: ["English", "Hindi", "Gujarati"],
        fee: 549,
        rating: 4.9,
        reviews: 112,
        image:
            "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600",
    },
    {
        id: 4,
        name: "Dr. Kavya Desai",
        qualification: "BAMS, MD Dravyaguna",
        specialty: "Skin & Hair",
        experience: 6,
        languages: ["English", "Hindi", "Gujarati"],
        fee: 449,
        rating: 4.7,
        reviews: 76,
        image:
            "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600",
    },
    {
        id: 5,
        name: "Dr. Arjun Shah",
        qualification: "BAMS, MD Kayachikitsa",
        specialty: "General Ayurveda",
        experience: 12,
        languages: ["English", "Hindi", "Gujarati"],
        fee: 699,
        rating: 4.9,
        reviews: 156,
        image:
            "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600",
    },
    {
        id: 6,
        name: "Dr. Nisha Rao",
        qualification: "BAMS, MD Ayurveda",
        specialty: "Women's Health",
        experience: 9,
        languages: ["English", "Hindi"],
        fee: 549,
        rating: 4.8,
        reviews: 89,
        image:
            "https://images.unsplash.com/photo-1598550880863-4e8aa3d0edb4?w=600",
    },
    {
        id: 7,
        name: "Dr. Dev Malhotra",
        qualification: "BAMS, MD Panchakarma",
        specialty: "Digestive Health",
        experience: 11,
        languages: ["English", "Hindi"],
        fee: 649,
        rating: 4.8,
        reviews: 103,
        image:
            "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=600",
    },
    {
        id: 8,
        name: "Dr. Isha Trivedi",
        qualification: "BAMS, MD Ayurveda",
        specialty: "Skin & Hair",
        experience: 5,
        languages: ["English", "Hindi", "Gujarati"],
        fee: 399,
        rating: 4.7,
        reviews: 68,
        image:
            "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600",
    },
];

const specialties = [
    "All Specialties",
    "General Ayurveda",
    "Digestive Health",
    "Women's Health",
    "Skin & Hair",
];

function DoctorsSection() {
    const [search, setSearch] = useState("");
    const [specialty, setSpecialty] = useState("All Specialties");
    const [sortBy, setSortBy] = useState("recommended");
    const [visibleCount, setVisibleCount] = useState(8);

    const filteredDoctors = useMemo(() => {
        let result = doctors.filter((doctor) => {
            const searchText = search.toLowerCase();

            const matchesSearch =
                doctor.name.toLowerCase().includes(searchText) ||
                doctor.qualification.toLowerCase().includes(searchText) ||
                doctor.specialty.toLowerCase().includes(searchText);

            const matchesSpecialty =
                specialty === "All Specialties" ||
                doctor.specialty === specialty;

            return matchesSearch && matchesSpecialty;
        });

        if (sortBy === "rating") {
            result.sort((a, b) => b.rating - a.rating);
        } else if (sortBy === "experience") {
            result.sort((a, b) => b.experience - a.experience);
        } else if (sortBy === "fee-low") {
            result.sort((a, b) => a.fee - b.fee);
        } else if (sortBy === "fee-high") {
            result.sort((a, b) => b.fee - a.fee);
        }

        return result;
    }, [search, specialty, sortBy]);

    const displayedDoctors = filteredDoctors.slice(0, visibleCount);

    const handleSpecialtyChange = (item) => {
        setSpecialty(item);
        setVisibleCount(8);
    };

    return (
        <section className="doctors-section" id="doctors">
            <div className="doctors-container">

                {/* SECTION HEADING */}
                <div className="doctors-heading">
                    <div>
                        <span className="section-eyebrow">
                            EXPERT CARE, ROOTED IN AYURVEDA
                        </span>

                        <h2>
                            Meet your path to <em>wellbeing.</em>
                        </h2>

                        <p>
                            Connect with experienced Ayurvedic practitioners who
                            understand your health journey.
                        </p>
                    </div>

                    <a href="#consultation-options" className="doctors-heading-link">
                        Explore consultations
                        <ArrowUpRight size={17} />
                    </a>
                </div>

                {/* SEARCH AND FILTERS */}
                <div className="doctor-search-panel">

                    <div className="doctor-search-box">
                        <Search size={19} />

                        <input
                            type="text"
                            placeholder="Search doctors by name or speciality..."
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setVisibleCount(8);
                            }}
                        />

                        {search && (
                            <button
                                type="button"
                                className="doctor-clear-search"
                                onClick={() => setSearch("")}
                            >
                                Clear
                            </button>
                        )}
                    </div>

                    <div className="doctor-specialty-tags">
                        {specialties.map((item) => (
                            <button
                                key={item}
                                type="button"
                                className={`doctor-specialty-tag ${specialty === item ? "active" : ""
                                    }`}
                                onClick={() => handleSpecialtyChange(item)}
                            >
                                {item}
                            </button>
                        ))}
                    </div>

                    <div className="doctor-sort-box">
                        <label htmlFor="doctor-sort">Sort by</label>

                        <select
                            id="doctor-sort"
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                        >
                            <option value="recommended">Recommended</option>
                            <option value="rating">Highest rated</option>
                            <option value="experience">Most experienced</option>
                            <option value="fee-low">Fee: Low to high</option>
                            <option value="fee-high">Fee: High to low</option>
                        </select>
                    </div>
                </div>

                {/* RESULTS COUNT */}
                <div className="doctor-results-heading">
                    <p>
                        Showing <strong>{displayedDoctors.length}</strong> of{" "}
                        <strong>{filteredDoctors.length}</strong> practitioners
                    </p>

                    {specialty !== "All Specialties" && (
                        <button
                            type="button"
                            onClick={() => handleSpecialtyChange("All Specialties")}
                        >
                            Clear filters
                        </button>
                    )}
                </div>

                {/* DOCTOR GRID */}
                {displayedDoctors.length > 0 ? (
                    <div className="doctors-grid">
                        {displayedDoctors.map((doctor) => (
                            <article className="doctor-card" key={doctor.id}>

                                {/* DOCTOR IMAGE */}
                                <div className="doctor-image">
                                    <img
                                        src={doctor.image}
                                        alt={doctor.name}
                                        loading="lazy"
                                    />

                                    <div className="doctor-rating">
                                        <Star size={13} fill="currentColor" />
                                        <span>{doctor.rating}</span>
                                        <span className="doctor-review-count">
                                            ({doctor.reviews})
                                        </span>
                                    </div>
                                </div>

                                {/* DOCTOR DETAILS */}
                                <div className="doctor-details">

                                    <div className="doctor-topline">
                                        <span className="doctor-specialty">
                                            {doctor.specialty}
                                        </span>

                                        <span className="doctor-experience">
                                            {doctor.experience}+ yrs
                                        </span>
                                    </div>

                                    <h3>{doctor.name}</h3>

                                    <p className="doctor-qualification">
                                        {doctor.qualification}
                                    </p>

                                    <p className="doctor-languages">
                                        {doctor.languages.join(" · ")}
                                    </p>

                                    <div className="doctor-bottom">
                                        <div className="doctor-fee">
                                            <span>Consultation</span>
                                            <strong>₹{doctor.fee}</strong>
                                        </div>

                                        <a
                                            href="#consultation-options"
                                            className="doctor-book-button"
                                        >
                                            <Video size={15} />
                                            Book
                                            <ArrowUpRight size={14} />
                                        </a>
                                    </div>

                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <div className="doctor-empty-state">
                        <Search size={30} />
                        <h3>No practitioners found</h3>
                        <p>
                            Try another name or choose a different specialty.
                        </p>

                        <button
                            type="button"
                            onClick={() => {
                                setSearch("");
                                setSpecialty("All Specialties");
                            }}
                        >
                            Clear search
                        </button>
                    </div>
                )}

                {/* VIEW MORE */}
                {visibleCount < filteredDoctors.length && (
                    <div className="doctor-directory-footer">
                        <button
                            type="button"
                            onClick={() =>
                                setVisibleCount((previous) => previous + 8)
                            }
                        >
                            View more practitioners
                            <ArrowUpRight size={17} />
                        </button>
                    </div>
                )}

            </div>
        </section>
    );
}

export default DoctorsSection;

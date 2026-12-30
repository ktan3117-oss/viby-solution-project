
import { Quote, Star } from "lucide-react";

const testimonials = [
    {
        name: "Aarohi Shah",
        location: "Ahmedabad",
        initials: "AS",
        treatment: "Skin & Hair Wellness",
        review:
            "My experience with AURA felt different from the beginning. The consultation was personal, thoughtful, and focused on understanding my lifestyle rather than just my symptoms.",
    },
    {
        name: "Riya Desai",
        location: "Surat",
        initials: "RD",
        treatment: "Women's Wellness",
        review:
            "I loved how easy it was to connect with a practitioner. The guidance felt approachable, and I finally had a wellness routine that felt realistic for my everyday life.",
    },
    {
        name: "Ishita Mehta",
        location: "Vadodara",
        initials: "IM",
        treatment: "Holistic Wellness",
        review:
            "AURA brings traditional wellness into a modern experience. I appreciated the time taken to understand my concerns and explain everything clearly.",
    },
];

function Testimonials() {
    return (
        <section className="testimonials-section" id="experiences">
            <div className="testimonials-container">

                <div className="testimonials-heading">
                    <div>
                        <span className="section-eyebrow">VOICES OF WELLNESS</span>
                        <h2>
                            Stories of care,
                            <br />
                            <em>healing & harmony.</em>
                        </h2>
                    </div>

                    <p>
                        Every wellness journey is personal. Here are a few stories
                        inspired by the kind of thoughtful care we believe in.
                    </p>
                </div>

                <div className="testimonials-grid">
                    {testimonials.map((item, index) => (
                        <article className="testimonial-card" key={item.name}>
                            <div className="testimonial-top">
                                <Quote size={30} strokeWidth={1.2} />
                                <span className="testimonial-number">
                                    0{index + 1}
                                </span>
                            </div>

                            <div className="testimonial-stars">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <Star
                                        key={star}
                                        size={13}
                                        fill="currentColor"
                                        strokeWidth={1}
                                    />
                                ))}
                            </div>

                            <p className="testimonial-review">
                                “{item.review}”
                            </p>

                            <div className="testimonial-divider"></div>

                            <div className="testimonial-person">
                                <div className="testimonial-avatar">
                                    {item.initials}
                                </div>

                                <div>
                                    <h3>{item.name}</h3>
                                    <span>{item.location}</span>
                                </div>

                                <span className="testimonial-treatment">
                                    {item.treatment}
                                </span>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="testimonials-footer">
                    <span>WELLNESS IS A JOURNEY, NOT A DESTINATION.</span>
                    <span>✳</span>
                </div>

            </div>
        </section>
    );
}

export default Testimonials;

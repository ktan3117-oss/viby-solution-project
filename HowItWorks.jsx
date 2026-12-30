
import {
    Search,
    UserRound,
    Video,
    Sprout,
    ArrowUpRight,
} from "lucide-react";

const steps = [
    {
        number: "01",
        title: "Discover your needs",
        description:
            "Explore your wellness goals and tell us what you would like to focus on.",
        icon: Search,
    },
    {
        number: "02",
        title: "Meet your practitioner",
        description:
            "Find an Ayurveda practitioner whose experience and approach suit your needs.",
        icon: UserRound,
    },
    {
        number: "03",
        title: "Receive personalised care",
        description:
            "Connect through an online consultation and discuss your wellness journey.",
        icon: Video,
    },
    {
        number: "04",
        title: "Continue your journey",
        description:
            "Stay connected with your care plan and explore suitable wellness resources.",
        icon: Sprout,
    },
];

function HowItWorks() {
    return (
        <section className="how-section" id="how-it-works">
            <div className="how-heading">
                <div>
                    <span className="section-eyebrow">
                        <span></span> A SIMPLE, THOUGHTFUL PROCESS
                    </span>

                    <h2>
                        Your journey to
                        <br />
                        better <em>wellbeing.</em>
                    </h2>
                </div>

                <div className="how-heading-right">
                    <p>
                        Personalised Ayurveda care, made easier.
                        From finding the right practitioner to
                        building a wellness routine that feels right
                        for you.
                    </p>

                    <a href="#doctors">
                        Begin your journey
                        <ArrowUpRight size={16} />
                    </a>
                </div>
            </div>

            <div className="how-visual">
                <div className="how-image">
                    <img
                        src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=1200&q=85"
                        alt="Peaceful natural wellness setting"
                    />

                    <div className="how-image-caption">
                        <span>THE AURA APPROACH</span>
                        <p>Care that considers the whole you.</p>
                    </div>
                </div>

                <div className="how-steps">
                    {steps.map((step) => {
                        const Icon = step.icon;

                        return (
                            <article className="how-step" key={step.number}>
                                <div className="how-step-top">
                                    <span>{step.number}</span>
                                    <Icon size={21} strokeWidth={1.3} />
                                </div>

                                <h3>{step.title}</h3>

                                <p>{step.description}</p>
                            </article>
                        );
                    })}
                </div>
            </div>

            <div className="how-footer">
                <span>YOUR WELLNESS JOURNEY STARTS HERE.</span>
                <a href="#doctors">
                    Find your practitioner
                    <ArrowUpRight size={16} />
                </a>
            </div>
        </section>
    );
}

export default HowItWorks;

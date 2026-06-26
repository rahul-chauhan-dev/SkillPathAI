import { Link } from "react-router-dom";

const CTABanner = () => {
    return (
        <section className="cta-banner">
            <div className="container">
                <h2>Ready to Build Your <span>Learning Path?</span></h2>
                <p>Join thousands of students who use SkillPath AI to learn faster, build projects, and land their dream jobs.</p>
                <Link to="/register">
                    <button className="btn btn-accent">Ready to Get Your Free Roadmap?</button>
                </Link>
            </div>
        </section>
    );
};

export default CTABanner;
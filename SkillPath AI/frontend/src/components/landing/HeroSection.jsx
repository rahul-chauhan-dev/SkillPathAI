import { Link } from "react-router-dom";

const HeroSection = () => {
    return (
        <section className="hero-section">
            <div className="container">
                <h1>Learn Smarter with <span>AI-Pawered Roadmaps</span></h1>
                <p>Get a personalized learning roadmap built by AI, chat with your AI mentor 24/7, discover real project ideas, and track every step of your progress.</p>
                <Link to="/register">
                    <button className="btn btn-primary">Get Your Free Roadmap</button>
                </Link>
                <Link to="/about">
                    <button className="btn btn-secondary">Learn More</button>
                </Link>
            </div>
        </section>
    );
};

export default HeroSection;
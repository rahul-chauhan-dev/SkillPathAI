import { Link } from "react-router-dom"

const Footer = () => {
  return (
    <footer className="footer">
        <div className="footer-container">
            <div>
                <h2>SkillPath AI</h2>
                <p>Empowering learners with AI-driven personalized learning paths. Join us in our mission to make quality education accessible to all.</p>
            </div>
            <div>
                <h2>Platform</h2>
                <div className="footer-links">
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
                <Link to="/login">Login</Link>
                <Link to="/signup">Register</Link>
            </div>
            </div>
            <div>
                <h2>SDG 4</h2>
                <p>Quality Education — Ensure inclusive and equitable quality education and promote lifelong learning opportunities for all.</p>
            </div>
            <p>&copy; {new Date().getFullYear()} SkillPath AI. All rights reserved. Built with ❤️ for SDG 4.</p>
        </div>
    </footer>
  )
}

export default Footer
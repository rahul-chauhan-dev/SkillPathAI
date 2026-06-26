import Footer from "../layout/Footer";

const AboutPage = () => (
    <div className="about-page">
        <NavBar/>
        <main>
            <section className="about-section">
                <div className="container">
                    <h1 className="page-title">About <span>SkillPath AI</span></h1>
                    <p className="page-description">
                        SkillPath AI was built to solve a real problem: millions of students want to learn technology skills, but have no structured, personalized guidance. We bridge that gap using AI.
                    </p>
                </div>
            </section>
            <section className="mission-section">
                <div className="container">
                    <h2 className="section-title">Our Mission</h2>
                    <p className="section-description">
                        We believe every student deserves access to quality, personalized education — regardless of their background or financial situation. SkillPath AI acts as an AI mentor that adapts to each learner's unique goals and pace.
                    </p>
                    <h2 className="section-title">SDG 4 Allignment</h2>
                    <p className="section-description">
                        Our platform directly supports <strong>UN SDG 4 - Quality Education</strong>: ensuring inclusive and equitable quality education and promoting lifelong learning opportunities for all.We focus specifically on Target 4.4 (digital and employable skills) and Target 4.b (expanding access to learning opportunities).  
                    </p>
                </div>
                <div>
                    {[
                        { emoji: '🎯', title: 'Personalized', desc: 'Every student gets a unique roadmap built for their goal and current level.' },
                        { emoji: '🤖', title: 'AI-Powered', desc: 'Groq LLaMA3 AI generates roadmaps, answers doubts, and recommends projects.' },
                        { emoji: '📈', title: 'Progress-Driven', desc: 'Visual tracking keeps learners motivated and accountable.' },
                        { emoji: '🆓', title: 'Free & Open', desc: 'Core features are free. Education should not have a paywall.' },
                    ].map(({ emoji, title, desc }) => (
                        <div className="feature-card" key={title}>
                            <div className="feature-emoji">{emoji}</div>
                            <h3 className="feature-title">{title}</h3>
                            <p className="feature-description">{desc}</p>
                        </div>
                    ))}
                </div>
            </section>
        </main>
        <Footer />
    </div>
)


export default AboutPage;
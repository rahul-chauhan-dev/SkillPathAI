const testimonials = [
  { name: 'Priya Sharma', role: 'Web Developer', text: 'SkillPath AI gave me a clear roadmap when I was completely lost. The AI chat answered every doubt I had at 2 AM!', avatar: 'PS' },
  { name: 'Arjun Mehta', role: 'CS Student', text: 'I generated my roadmap and built 3 projects following it. Got my first internship within 4 months!', avatar: 'AM' },
  { name: 'Fatima Khan', role: 'Career Switcher', text: 'Switched from marketing to data science using this platform. The personalized plan made all the difference.', avatar: 'FK' },
]
const TestimonialSection = () => {
    return (
        <section className="testimonial-section">  
            <div className="testimonial-container">
                <h2 className="section-title">What Students Say</h2>
                <p className="section-subtitle">Real results from real learners on their journey to becoming developers.</p>
                <div className="testimonial-cards">
                    {testimonials.map((testimonial, index) => (
                        <div className="testimonial-card" key={index}>
                            <p>"{testimonial.text}"</p>
                            <h4>- {testimonial.name}</h4>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
                        
}

export default TestimonialSection;
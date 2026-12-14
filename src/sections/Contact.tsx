
import './Contact.css'

function Contact() {
    return (
        <section id="contact" className="contact">
            <div className="contact-heading">
                <p className="section-label">05 / GET IN TOUCH</p>
                <h2>Let's Start a Conversation<span>.</span></h2>
                <p>
                    Open to software development opportunities,
                    collaborations, and meaningful conversations.
                </p>
            </div>

            <div className="contact-content">
                <div className="contact-info">
                    <p className="contact-eyebrow">CONTACT DETAILS</p>
                    <h3>I'd love to hear from you.</h3>

                    <p className="contact-description">
                        Whether you have a job opportunity, a project idea,
                        or simply want to connect, feel free to reach out.
                    </p>

                    <a
                        href="mailto:mukthamuktha662@gmail.com"
                        className="contact-link"
                    >
                        <span className="contact-icon">✉</span>
                        <span className="contact-link-text">
                            <small>EMAIL</small>
                            mukthamuktha662@gmail.com
                        </span>
                        <span className="contact-arrow">↗</span>
                    </a>

                    <a
                        href="https://linkedin.com/in/2004-muktha"
                        target="_blank"
                        rel="noreferrer"
                        className="contact-link"
                    >
                        <span className="contact-icon">in</span>
                        <span className="contact-link-text">
                            <small>LINKEDIN</small>
                            Connect with me
                        </span>
                        <span className="contact-arrow">↗</span>
                    </a>

                    <a
                        href="https://github.com/Muktha20"
                        target="_blank"
                        rel="noreferrer"
                        className="contact-link"
                    >
                        <span className="contact-icon">⌘</span>
                        <span className="contact-link-text">
                            <small>GITHUB</small>
                            Explore my projects
                        </span>
                        <span className="contact-arrow">↗</span>
                    </a>
                </div>

                <div className="contact-message">
                    <span className="contact-message-number">LET'S CONNECT</span>

                    <div>
                        <h3>Have an opportunity in mind?</h3>
                        <p>
                            I'm ready to learn, contribute, and grow
                            as a software developer. Let's connect.
                        </p>
                    </div>

                    <a
                        href="mailto:mukthamuktha662@gmail.com?subject=Software%20Development%20Opportunity"
                        className="contact-button"
                    >
                        Send Me an Email <span>↗</span>
                    </a>

                    <span className="contact-decoration" aria-hidden="true">
                        M.
                    </span>
                </div>
            </div>
        </section>
    )
}

export default Contact

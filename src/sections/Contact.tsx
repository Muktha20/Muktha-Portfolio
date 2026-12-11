
import './Contact.css'

function Contact() {
    return (
        <section id="contact" className="contact">
            <div className="contact-heading">
                <p className="section-label">LET'S CONNECT</p>
                <h2>Get In Touch</h2>
                <p>
                    I am open to software development opportunities.
                    Feel free to connect with me.
                </p>
            </div>

            <div className="contact-content">
                <div className="contact-info">
                    <h3>Let's work together!</h3>

                    <p>
                        Have an opportunity or want to discuss a project?
                        I'd be happy to hear from you.
                    </p>

                    <a
                        href="mailto:mukthamuktha662@gmail.com"
                        className="contact-link"
                    >
                        <span>Email</span>
                        mukthamuktha662@gmail.com
                    </a>

                    <a
                        href="https://linkedin.com/in/2004-muktha"
                        target="_blank"
                        rel="noreferrer"
                        className="contact-link"
                    >
                        <span>LinkedIn</span>
                        Visit my LinkedIn profile
                    </a>

                    <a
                        href="https://github.com/Muktha20"
                        target="_blank"
                        rel="noreferrer"
                        className="contact-link"
                    >
                        <span>GitHub</span>
                        Visit my GitHub profile
                    </a>
                </div>

                <div className="contact-message">
                    <h3>Looking for a Developer?</h3>

                    <p>
                        I am excited to learn, contribute, and grow
                        as a software developer.
                    </p>

                    <a
                        href="mailto:mukthamuktha662@gmail.com"
                        className="contact-button"
                    >
                        Send Me an Email
                    </a>
                </div>
            </div>
        </section>
    )
}

export default Contact


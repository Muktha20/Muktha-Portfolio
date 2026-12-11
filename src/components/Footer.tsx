
import './Footer.css'

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">
                <h2>Muktha N</h2>

                <p>
                    Java Full Stack Developer | Building and learning
                    through technology.
                </p>

                <div className="footer-links">
                    <a href="#home">Home</a>
                    <a href="#about">About</a>
                    <a href="#skills">Skills</a>
                    <a href="#projects">Projects</a>
                    <a href="#contact">Contact</a>
                </div>

                <div className="footer-socials">
                    <a
                        href="https://linkedin.com/in/2004-muktha"
                        target="_blank"
                        rel="noreferrer"
                    >
                        LinkedIn
                    </a>

                    <a
                        href="https://github.com/Muktha20"
                        target="_blank"
                        rel="noreferrer"
                    >
                        GitHub
                    </a>
                </div>

                <div className="footer-bottom">
                    <p>© {new Date().getFullYear()} Muktha N. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer

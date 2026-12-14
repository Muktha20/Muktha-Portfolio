
import './Footer.css'

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">

                <div className="footer-main">
                    <div className="footer-brand">
                        <h2>Muktha N<span>.</span></h2>
                        <p>
                            Java Full Stack Developer
                            <br />
                            Learning, building, and growing through technology.
                        </p>
                    </div>

                    <div className="footer-navigation">
                        <p className="footer-label">EXPLORE</p>
                        <div className="footer-links">
                            <a href="#home">Home</a>
                            <a href="#about">About</a>
                            <a href="#skills">Skills</a>
                            <a href="#projects">Projects</a>
                            <a href="#education">Education</a>
                            <a href="#contact">Contact</a>
                        </div>
                    </div>

                    <div className="footer-social">
                        <p className="footer-label">FIND ME ONLINE</p>
                        <a
                            href="https://linkedin.com/in/2004-muktha"
                            target="_blank"
                            rel="noreferrer"
                        >
                            LinkedIn ↗
                        </a>
                        <a
                            href="https://github.com/Muktha20"
                            target="_blank"
                            rel="noreferrer"
                        >
                            GitHub ↗
                        </a>
                        <a href="mailto:mukthamuktha662@gmail.com">
                            Email ↗
                        </a>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>
                        © {new Date().getFullYear()} Muktha N. All rights reserved.
                    </p>

                    <a href="#home" className="back-to-top">
                        Back to top ↑
                    </a>
                </div>

            </div>
        </footer>
    )
}

export default Footer

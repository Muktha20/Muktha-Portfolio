
import './Home.css'

function Home() {
    return (
        <section id="home" className="home">
            <div className="hero-photo" aria-hidden="true" />
            <div className="hero-overlay" />

            {/* Top-right decorative arrow */}
            <a href="#about" className="hero-corner-arrow" aria-label="Explore about section">
                ↗
            </a>

            {/* Main typography */}
            <div className="hero-title">
                <span className="title-outline">FULL STACK</span>
                <span className="title-solid">DEVELOPER</span>
            </div>

            {/* Introduction */}
            <div className="hero-intro">
                <span className="intro-line" />
                <p>Creating thoughtful digital experiences.</p>
            </div>

            {/* Floating technology labels */}
            <div className="tech-float tech-java">JAVA</div>
            <div className="tech-float tech-react">REACT</div>
            <div className="tech-float tech-spring">SPRING BOOT</div>
            <div className="tech-float tech-mysql">MYSQL</div>

            {/* Bottom content */}
            <div className="hero-bottom">

                <div className="hero-actions">
                    <div className="resume-buttons">
                        <a
                            href="/Muktha_Resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="resume-btn primary-btn"
                        >
                            VIEW RESUME <span>↗</span>
                        </a>

                        <a
                            href="/Muktha_Resume.pdf"
                            download="Muktha_N_Resume.pdf"
                            className="resume-btn secondary-btn"
                        >
                            DOWNLOAD <span>↓</span>
                        </a>
                    </div>

                    <div className="social-links">
                        <a
                            href="https://linkedin.com/in/2004-muktha"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            LINKEDIN ↗
                        </a>

                        <span>/</span>

                        <a
                            href="https://github.com/Muktha20"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            GITHUB ↗
                        </a>
                    </div>
                </div>

                <div className="hero-right">
                    <div className="tech-caption">MY TECH STACK</div>

                    <div className="tech-list">
                        <span>JAVA</span>
                        <span>REACT</span>
                        <span>SPRING BOOT</span>
                        <span>MYSQL</span>
                    </div>

                    <a href="#projects" className="explore-link">
                        EXPLORE MY WORK <span>↗</span>
                    </a>
                </div>
            </div>

            {/* Scroll indicator */}
            <a href="#about" className="hero-scroll">
                SCROLL TO EXPLORE <span>↓</span>
            </a>
        </section>
    )
}

export default Home

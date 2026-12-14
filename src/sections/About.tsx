
import './About.css'

function About() {
    return (
        <section id="about" className="about">
            <div className="about-layout">

                <div className="about-intro">
                    <p className="section-label">01 / ABOUT ME</p>

                    <h2>
                        Computer Science
                        <span> & Engineering</span>
                        Graduate
                    </h2>

                    <p className="about-highlight">
                        Interested in Java Full Stack Development.
                    </p>

                    <div className="about-stats">
                        <div className="stat-item">
                            <span className="stat-number">8.9</span>
                            <span className="stat-label">CGPA</span>
                        </div>

                        <div className="stat-divider" />

                        <div className="stat-item">
                            <span className="stat-number">BE</span>
                            <span className="stat-label">DEGREE</span>
                        </div>
                    </div>

                    <p className="college-name">
                        ACS COLLEGE OF ENGINEERING
                    </p>
                </div>

                <div className="about-content">
                    <h3>A little about me</h3>

                    <p>
                        I am a Computer Science and Engineering graduate
                        interested in Java Full Stack Development.
                    </p>

                    <p>
                        I have a foundation in Java, SQL, HTML, CSS and
                        JavaScript. I enjoy understanding how applications
                        work and improving my development skills through
                        hands-on practice.
                    </p>

                    <p>
                        I am currently exploring modern development tools
                        and frameworks while working on personal projects.
                    </p>

                    <div className="about-tech">
                        <span>JAVA</span>
                        <span>SQL</span>
                        <span>JAVASCRIPT</span>
                        <span>HTML</span>
                        <span>CSS</span>
                    </div>
                </div>

            </div>
        </section>
    )
}

export default About

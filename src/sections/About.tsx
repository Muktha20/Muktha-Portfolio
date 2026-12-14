
import './About.css'

function About() {
    return (
        <section id="about" className="about">

            <div className="about-layout">

                <div className="about-intro">
                    <p className="section-label">GET TO KNOW ME</p>

                    <h2>
                        About <span>Me.</span>
                    </h2>

                    <p className="about-highlight">
                        Building my foundation in software development
                        through continuous learning and practical projects.
                    </p>

                    <div className="about-tech">
                        <span>Java</span>
                        <span>SQL</span>
                        <span>JavaScript</span>
                        <span>Web Development</span>
                    </div>
                </div>

                <div className="about-content">

                    <p>
                        I am a Computer Science graduate with a strong
                        interest in Java Full Stack Development and software
                        engineering. I enjoy learning new technologies and
                        building responsive, user-friendly web applications.
                    </p>

                    <p>
                        My technical skills include Java, SQL, HTML, CSS,
                        JavaScript, and database concepts. I am also exploring
                        modern frameworks and development tools to strengthen
                        my software development skills.
                    </p>

                    <p>
                        I am looking forward to starting my career in software
                        development, contributing to real-world projects, and
                        continuously growing as a developer.
                    </p>

                </div>

            </div>

        </section>
    )
}

export default About

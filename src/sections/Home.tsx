import './Home.css'

function Home() {
    return (
        <section id="home" className="home">

            <div className="home-content">
                <p>Hello, I'm</p>

                <h1>Muktha N</h1>

                <h2>Java Full Stack Developer</h2>

                <p>
                    I am a Computer Science graduate passionate about
                    building responsive web applications and
                    database-driven solutions.
                </p>

                <div className="home-buttons">
                    <a
                        href="/Muktha_Resume.pdf"
                        target="_blank"
                        rel="noreferrer"
                        className="btn-primary"
                    >
                        View Resume
                    </a>

                    <a
                        href="/Muktha_Resume.pdf"
                        download="Muktha_Resume.pdf"
                        className="btn-secondary"
                    >
                        Download Resume
                    </a>

                    <a href="#contact" className="btn-secondary">
                        Contact Me
                    </a>
                </div>
            </div>

            <div className="home-image">
                <img
                    src="/muktha-profile.png"
                    alt="Muktha N - Java Full Stack Developer"
                />
            </div>

        </section>
    )
}

export default Home
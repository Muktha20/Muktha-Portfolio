
import './Projects.css'

const projects = [
    {
        number: '01',
        title: 'AI-Based Resume Optimization Framework',
        type: 'Final-Year Team Project',
        description:
            'An AI-powered platform designed to analyze resumes, provide ATS compatibility feedback, identify skill gaps, and support resume creation and interview preparation.',
        technologies: ['Python', 'Streamlit', 'NLP', 'Machine Learning'],
    },
    {
        number: '02',
        title: 'VADERA – Luxury E-Commerce Website',
        type: 'E-Commerce Website',
        description:
            'A luxury e-commerce website concept featuring product browsing, shopping cart functionality, automatic price calculation, and an admin interface for managing products.',
        technologies: ['HTML', 'CSS', 'JavaScript'],
    },
    {
        number: '03',
        title: 'TECxCSE – Technical Symposium Website',
        type: 'Team Project',
        description:
            'A website developed for a national-level technical symposium, providing event information, schedules, and registration details for participants.',
        technologies: ['HTML', 'CSS', 'JavaScript'],
    },
]

function Projects() {
    return (
        <section id="projects" className="projects">

            <div className="projects-heading">
                <p className="section-label">MY WORK</p>
                <h2>Featured Projects</h2>
                <p>
                    Exploring ideas and building practical solutions
                    through technology.
                </p>
            </div>

            <div className="projects-grid">
                {projects.map((project) => (
                    <article className="project-card" key={project.number}>

                        <div className="project-top">
                            <span className="project-number">
                                {project.number}
                            </span>
                            <span className="project-type">
                                {project.type}
                            </span>
                        </div>

                        <h3>{project.title}</h3>

                        <p className="project-description">
                            {project.description}
                        </p>

                        <div className="project-technologies">
                            {project.technologies.map((technology) => (
                                <span key={technology}>
                                    {technology}
                                </span>
                            ))}
                        </div>

                    </article>
                ))}
            </div>

        </section>
    )
}

export default Projects

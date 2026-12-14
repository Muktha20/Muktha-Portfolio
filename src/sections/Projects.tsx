
import './Projects.css'

const projects = [
    {
        number: '01',
        title: 'AI-Based Resume Optimization Framework',
        type: 'FINAL-YEAR TEAM PROJECT',
        featured: true,
        description:
            'An AI-powered platform designed to analyze resumes, provide ATS compatibility feedback, identify skill gaps, and support resume creation and interview preparation.',
        technologies: ['Python', 'Streamlit', 'NLP', 'Machine Learning'],
    },
    {
        number: '02',
        title: 'VADERA – Luxury E-Commerce Website',
        type: 'E-COMMERCE WEBSITE',
        featured: false,
        description:
            'A luxury e-commerce website concept featuring product browsing, shopping cart functionality, automatic price calculation, and an admin interface for managing products.',
        technologies: ['HTML', 'CSS', 'JavaScript'],
    },
    {
        number: '03',
        title: 'TECxCSE – Technical Symposium Website',
        type: 'TEAM PROJECT',
        featured: false,
        description:
            'A website developed for a national-level technical symposium, providing event information, schedules, and registration details for participants.',
        technologies: ['HTML', 'CSS', 'JavaScript'],
    },
]

function Projects() {
    return (
        <section id="projects" className="projects">

            <div className="projects-heading">
                <p className="section-label">03 / SELECTED WORK</p>
                <h2>Projects I've Worked On<span>.</span></h2>
                <p>
                    A selection of academic and development projects.
                </p>
            </div>

            <div className="projects-grid">
                {projects.map((project) => (
                    <article
                        className={`project-card ${project.featured ? 'featured-project' : ''}`}
                        key={project.number}
                    >

                        <div className="project-top">
                            <span className="project-number">
                                {project.number}
                            </span>

                            <span className="project-type">
                                {project.type}
                            </span>
                        </div>

                        <div className="project-body">
                            <h3>{project.title}</h3>

                            <p className="project-description">
                                {project.description}
                            </p>
                        </div>

                        <div className="project-footer">
                            <p className="technology-label">TECHNOLOGIES</p>

                            <div className="project-technologies">
                                {project.technologies.map((technology) => (
                                    <span key={technology}>
                                        {technology}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <span className="project-decoration" aria-hidden="true">
                            {project.number}
                        </span>

                    </article>
                ))}
            </div>

            <p className="projects-note">
                Academic, collaborative and personal development work.
            </p>

        </section>
    )
}

export default Projects

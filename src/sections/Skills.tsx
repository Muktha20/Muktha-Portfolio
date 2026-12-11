
import './Skills.css'

const skillCategories = [
    {
        title: 'Programming Languages',
        skills: ['Java', 'JavaScript', 'SQL'],
    },
    {
        title: 'Frontend Development',
        skills: ['HTML5', 'CSS3', 'Bootstrap', 'Responsive Design'],
    },
    {
        title: 'Backend Development',
        skills: ['JDBC', 'Servlets', 'JSP', 'Hibernate', 'Spring'],
    },
    {
        title: 'Database & Tools',
        skills: ['MySQL', 'Git', 'GitHub', 'Eclipse IDE', 'VS Code'],
    },
]

function Skills() {
    return (
        <section id="skills" className="skills">
            <div className="skills-heading">
                <p className="section-label">WHAT I KNOW</p>
                <h2>My Technical Skills</h2>
                <p>Technologies and tools I use and continue to learn.</p>
            </div>

            <div className="skills-grid">
                {skillCategories.map((category) => (
                    <div className="skill-card" key={category.title}>
                        <h3>{category.title}</h3>

                        <div className="skill-list">
                            {category.skills.map((skill) => (
                                <span className="skill-tag" key={skill}>
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Skills

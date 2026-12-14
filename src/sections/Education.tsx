
import './Education.css'

const education = [
    {
        degree: 'Bachelor of Engineering – Computer Science',
        institution: 'ACS College of Engineering',
        duration: '2022 – 2026',
        result: 'CGPA: 8.9',
    },
    {
        degree: 'Pre-University Course (PUC)',
        institution: 'Varin PU College',
        duration: '2020 – 2022',
        result: 'Percentage: 85%',
    },
    {
        degree: 'SSLC',
        institution: 'Anthyodaya English High School',
        duration: '2017 – 2020',
        result: 'Percentage: 96.6%',
    },
]

const certifications = [
    'Full Stack Development – Udemy',
    'Core Java Completion Certificate – Nerlax',
    'Java Training – JSpiders',
    'Java Full Stack Development – ICT Academy',
]

function Education() {
    return (
        <section id="education" className="education">

            <div className="education-heading">
                <p className="section-label">MY BACKGROUND</p>
                <h2>Education & Certifications</h2>
                <p>
                    My academic journey and professional learning.
                </p>
            </div>

            <div className="education-layout">

                <div className="education-column">
                    <h3>Education</h3>

                    <div className="education-timeline">
                        {education.map((item) => (
                            <article
                                className="education-card"
                                key={item.degree}
                            >
                                <span className="education-dot"></span>

                                <span className="education-duration">
                                    {item.duration}
                                </span>

                                <h4>{item.degree}</h4>

                                <p>{item.institution}</p>

                                <strong>{item.result}</strong>
                            </article>
                        ))}
                    </div>
                </div>

                <div className="certification-column">
                    <h3>Certifications</h3>

                    <div className="certification-list">
                        {certifications.map((certificate, index) => (
                            <article
                                className="certification-card"
                                key={certificate}
                            >
                                <span className="certificate-number">
                                    0{index + 1}
                                </span>

                                <p>{certificate}</p>
                            </article>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    )
}

export default Education

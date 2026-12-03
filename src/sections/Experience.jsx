import '../styles/Experience.css';
import useIntersectionObserver from '../hooks/useIntersectionObserver';

const EXPERIENCES = [
    {
        id: 1,
        role: 'Software Engineer',
        company: 'DETIP · Remote, United States',
        date: 'Nov 2024 – Present',
        highlights: [
            'Engineered high-performance Django REST APIs to streamline cross-system communication and manage complex laboratory report data.',
            'Designed standardized endpoints and implemented robust authentication protocols to enforce secure access to critical resources.',
            'Leveraged Docker Engine and PostgreSQL to optimize deployment workflows, enhance data retrieval efficiency, and ensure reliable system operations.',
        ],
    },
    {
        id: 2,
        role: 'Software Engineer Intern',
        company: 'DETIP · Remote, United States',
        date: 'May 2024 – Nov 2024',
        highlights: [
            'Contributed to core backend API development, database query optimization, and containerized deployment pipelines prior to transitioning into a full-time engineering role.',
        ],
    },
    {
        id: 3,
        role: 'Full-Stack Web Developer',
        company: 'Self-Employed · San Cristóbal, Venezuela',
        date: 'Jan 2020 – Jan 2022',
        highlights: [
            'Designed and delivered custom full-stack web applications using React, Django, and SQL, prioritizing responsive UI/UX (prototyped in Figma) and efficient data management.',
            'Engineered real-time API integrations and multi-criteria filtering systems for restaurant discovery platforms.',
            'Managed the end-to-end software development lifecycle, including containerized deployments using Docker and Git.',
        ],
    },
];

const Experience = () => {
    const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

    return (
        <section id="experience" className="section experience-section" ref={ref}>
            <div className="container">
                <h2 className="section-title">Experience</h2>
                <div className={`timeline ${isVisible ? 'visible' : ''}`}>
                    {EXPERIENCES.map((exp, index) => (
                        <div
                            key={exp.id}
                            className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
                            style={{ transitionDelay: `${index * 150}ms` }}
                        >
                            <div className="timeline-content">
                                <span className="date">{exp.date}</span>
                                <h3 className="role">{exp.role}</h3>
                                <h4 className="company">{exp.company}</h4>
                                <ul className="experience-list">
                                    {exp.highlights.map((item) => (
                                        <li key={item} className="experience-bullet">
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;

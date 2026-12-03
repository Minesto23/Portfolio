import '../styles/About.css';
import useIntersectionObserver from '../hooks/useIntersectionObserver';
import resumePdf from '../assets/resume.pdf';

const SKILL_CATEGORIES = [
    {
        title: 'Languages',
        items: [
            { name: 'Python', icon: 'devicon-python-plain' },
            { name: 'Go (Golang)', icon: 'devicon-go-original-wordmark' },
            { name: 'C', icon: 'devicon-c-plain' },
            { name: 'Java', icon: 'devicon-java-plain' },
            { name: 'Bash', icon: 'devicon-bash-plain' },
            { name: 'SQL', badge: 'SQL' },
        ],
    },
    {
        title: 'Backend & Frameworks',
        items: [
            { name: 'Django', icon: 'devicon-django-plain' },
            { name: 'Django REST', badge: 'DRF' },
            { name: 'Flask', icon: 'devicon-flask-original' },
            { name: 'Spring Boot', icon: 'devicon-spring-original' },
            { name: 'React', icon: 'devicon-react-original' },
        ],
    },
    {
        title: 'Databases',
        items: [
            { name: 'PostgreSQL', icon: 'devicon-postgresql-plain' },
            { name: 'MySQL', icon: 'devicon-mysql-plain' },
            { name: 'MongoDB', icon: 'devicon-mongodb-plain' },
        ],
    },
    {
        title: 'DevOps & Infrastructure',
        items: [
            { name: 'Docker', icon: 'devicon-docker-plain' },
            { name: 'Linux', icon: 'devicon-linux-plain' },
            { name: 'Nginx', icon: 'devicon-nginx-original' },
            { name: 'Git', icon: 'devicon-git-plain' },
            { name: 'AWS', icon: 'devicon-amazonwebservices-plain-wordmark' },
            { name: 'CUDA', badge: 'GPU' },
        ],
    },
];

const EDUCATION = [
    {
        degree: 'B.Sc. in Software Engineering',
        school: 'University of Europe for Applied Sciences',
        location: 'Potsdam, Germany',
        period: 'Mar 2022 – Mar 2025',
        details: 'Final grade: 84.94 / 100 · Thesis: Evaluating the Efficiency of CNNs vs. Traditional Methods in the Detection of Pneumonia and Melanoma.',
    },
    {
        degree: 'Electronic Engineering (Completed 4 Years / Coursework)',
        school: 'Universidad Nacional Experimental del Táchira',
        location: 'San Cristóbal, Venezuela',
        period: 'Oct 2016 – Aug 2021',
        details: 'Strong analytical foundation in circuits, mathematics, systems efficiency, and low-level programming.',
    },
];

const LANGUAGES = [
    { name: 'Spanish', level: 'Native' },
    { name: 'English', level: 'C1 / C2' },
    { name: 'German', level: 'A2' },
];

const About = () => {
    const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

    return (
        <section id="about" className="section about-section" ref={ref}>
            <div className={`container about-container ${isVisible ? 'visible' : ''}`}>
                <div className="about-overview">
                    <h2 className="section-title">About Me</h2>
                    <p className="about-text">
                        I am a Software Engineer with a B.Sc. in Software Engineering and hands-on
                        experience architecting scalable backend systems, secure RESTful APIs, and
                        containerized infrastructure.
                    </p>
                    <p className="about-text">
                        My core focus spans Python (Django/Flask), Go, PostgreSQL, and Docker—with a
                        strong emphasis on clean architecture, concurrency, zero-dependency systems
                        tooling, and reliable DevOps workflows.
                    </p>

                    <div className="education-block">
                        <h3 className="subsection-title">Education</h3>
                        <div className="education-list">
                            {EDUCATION.map((edu) => (
                                <div key={edu.degree} className="education-card">
                                    <div className="education-header">
                                        <h4 className="education-degree">{edu.degree}</h4>
                                        <span className="education-period">{edu.period}</span>
                                    </div>
                                    <p className="education-school">
                                        {edu.school} · {edu.location}
                                    </p>
                                    <p className="education-details">{edu.details}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="languages-block">
                        <h3 className="subsection-title">Languages</h3>
                        <div className="languages-list">
                            {LANGUAGES.map((lang) => (
                                <span key={lang.name} className="language-pill">
                                    <strong>{lang.name}</strong> · {lang.level}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="about-actions">
                        <a
                            href={resumePdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary"
                        >
                            Download Public CV (PDF)
                        </a>
                    </div>
                </div>

                <div className="about-skills">
                    <h3 className="subsection-title skills-heading">Technical Stack</h3>
                    <div className="skill-categories">
                        {SKILL_CATEGORIES.map((category) => (
                            <div key={category.title} className="skill-category-card">
                                <h4 className="skill-category-title">{category.title}</h4>
                                <div className="skills-list">
                                    {category.items.map((skill) => (
                                        <div key={skill.name} className="skill-chip">
                                            {skill.icon ? (
                                                <i className={`${skill.icon} skill-icon`} aria-hidden="true"></i>
                                            ) : (
                                                <span className="skill-monogram" aria-hidden="true">
                                                    {skill.badge}
                                                </span>
                                            )}
                                            <span className="skill-label">{skill.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;

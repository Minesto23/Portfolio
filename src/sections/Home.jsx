import '../styles/Home.css';
import profileImg from '../assets/profile.jpg';
import resumePdf from '../assets/resume.pdf';

const Home = () => {
    return (
        <section id="home" className="section home-section">
            <div className="container home-container">
                <div className="home-content">
                    <div className="hero-eyebrow fade-in-stagger delay-1">
                        <span className="status-dot" aria-hidden="true"></span>
                        <span>Software Engineer · Potsdam, Germany</span>
                    </div>

                    <h1 className="hero-title fade-in-stagger delay-2">
                        Hi, I&apos;m <span className="text-gradient">Miguel Morales</span>
                    </h1>

                    <p className="hero-subtitle fade-in-stagger delay-3">
                        Backend &amp; Systems Engineer{' '}
                        <span className="hero-handle">(@Minesto23)</span>
                    </p>

                    <p className="hero-description fade-in-stagger delay-4">
                        B.Sc. in Software Engineering with hands-on experience designing scalable
                        backend systems, RESTful APIs, Go developer tools, and containerized
                        infrastructure with Python, Go, PostgreSQL, and Docker.
                    </p>

                    <div className="cta-buttons fade-in-stagger delay-5">
                        <a href="#projects" className="btn btn-primary">
                            View Projects
                        </a>
                        <a
                            href={resumePdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-outline"
                        >
                            Download CV
                        </a>
                        <a href="#contact" className="btn btn-ghost">
                            Contact Me
                        </a>
                    </div>

                    <div className="hero-socials fade-in-stagger delay-5">
                        <a
                            href="https://github.com/Minesto23"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hero-social-link"
                        >
                            <i className="devicon-github-original" aria-hidden="true"></i>
                            <span>GitHub</span>
                        </a>
                        <a
                            href="https://www.linkedin.com/in/miguele-moralesm/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hero-social-link"
                        >
                            <i className="devicon-linkedin-plain" aria-hidden="true"></i>
                            <span>LinkedIn</span>
                        </a>
                    </div>
                </div>

                <div className="home-visual fade-in-stagger delay-3">
                    <div className="hero-portrait-frame">
                        <img
                            src={profileImg}
                            alt="Miguel Morales — Software Engineer"
                            className="hero-portrait-img"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Home;

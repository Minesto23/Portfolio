import '../styles/Projects.css';
import useIntersectionObserver from '../hooks/useIntersectionObserver';
import peerwireImg from '../assets/peerwire.png';
import nookImg from '../assets/nook.svg';
import karasuImg from '../assets/karasu.svg';
import thesisImg from '../assets/thesis.svg';
import animecodexImg from '../assets/animecodex.png';
import nebulasoundImg from '../assets/nebulasound.png';

const PROJECTS = [
    {
        id: 1,
        title: 'PeerWire — Concurrent BitTorrent Client',
        desc: 'Full-featured BitTorrent client built from scratch in Go with zero external dependencies. Implements Bencode serialization, TCP Peer Wire protocol, HTTP/UDP multi-tracker discovery, and a concurrent worker-pool engine with CLI and real-time local web GUI.',
        tags: ['Go', 'Concurrency', 'P2P Protocol', 'Zero Deps'],
        image: peerwireImg,
        code: 'https://github.com/Minesto23/peerwire',
    },
    {
        id: 2,
        title: 'Nook — Instant Dev Environments',
        desc: 'A single, statically compiled Go binary that orchestrates Docker to spin up instant, throwaway development environments from any directory—eliminating host drift and setup friction.',
        tags: ['Go', 'Docker', 'CLI', 'DevOps'],
        image: nookImg,
        code: 'https://github.com/Minesto23/Nook',
    },
    {
        id: 3,
        title: 'Karasu — Linux File Organizer Daemon',
        desc: 'Zero-dependency Go daemon for Linux that monitors ~/Downloads and classifies incoming files using true binary headers (magic numbers) instead of extensions, preventing overwrites with structured audit logs and FreeDesktop Trash cleanup.',
        tags: ['Go', 'Linux Daemon', 'Systems', 'Zero Deps'],
        image: karasuImg,
        code: 'https://github.com/Minesto23/Karasu',
    },
    {
        id: 4,
        title: 'B.Sc. Thesis — CNNs vs. Traditional ML',
        desc: 'Evaluating the Efficiency of CNNs versus Traditional Methods in the Detection of Pneumonia and Melanoma. Built and benchmarked deep learning and classical ML pipelines on chest X-ray and ISIC skin lesion datasets (Final Grade: 84.94 / 100).',
        tags: ['Python', 'Deep Learning', 'Computer Vision', 'CUDA'],
        image: thesisImg,
        badge: 'B.Sc. Thesis · UE Potsdam',
    },
    {
        id: 5,
        title: 'Nebula Sound AI',
        desc: 'AI-powered music recommendation system leveraging machine learning models to analyze track features, curate personalized playlists, and surface new artists.',
        tags: ['Python', 'AI / ML', 'Data Science'],
        image: nebulasoundImg,
        code: 'https://github.com/Minesto23/Nebula-Sound-AI-Music-Recommender',
    },
    {
        id: 6,
        title: 'Anime Codex',
        desc: 'Hybrid anime recommendation app in Python combining content-based and collaborative filtering across Kaggle and MyAnimeList datasets, complete with autocomplete search and hidden-gem discovery.',
        tags: ['Python', 'Recommendation Systems', 'ML'],
        image: animecodexImg,
        code: 'https://github.com/Minesto23/Anime-Codex',
    },
];

const Projects = () => {
    const [ref, isVisible] = useIntersectionObserver({ threshold: 0.08 });

    return (
        <section id="projects" className="section projects-section" ref={ref}>
            <div className="container">
                <h2 className="section-title">Featured Projects</h2>
                <div className={`projects-grid ${isVisible ? 'visible' : ''}`}>
                    {PROJECTS.map((project, index) => (
                        <article
                            key={project.id}
                            className="project-card"
                            style={{ transitionDelay: `${index * 100}ms` }}
                        >
                            <div className="project-img-wrapper">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="project-img"
                                    loading="lazy"
                                />
                            </div>
                            <div className="project-content">
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-desc">{project.desc}</p>
                                <div className="project-tags">
                                    {project.tags.map((tag) => (
                                        <span key={tag} className="tag">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <div className="project-links">
                                    {project.demo && (
                                        <a
                                            href={project.demo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="link-btn"
                                        >
                                            Live Demo ↗
                                        </a>
                                    )}
                                    {project.code && (
                                        <a
                                            href={project.code}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="link-btn"
                                        >
                                            GitHub ↗
                                        </a>
                                    )}
                                    {project.badge && (
                                        <span className="project-badge">{project.badge}</span>
                                    )}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;

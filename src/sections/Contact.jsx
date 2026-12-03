import { useState } from 'react';
import '../styles/Contact.css';
import useIntersectionObserver from '../hooks/useIntersectionObserver';

const CONTACT_EMAIL = 'minesto23@gmail.com';

const encodeForm = (data) =>
    Object.keys(data)
        .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
        .join('&');

const Contact = () => {
    const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
        'bot-field': '',
    });
    const [status, setStatus] = useState({ type: 'idle', text: '' });
    const [copied, setCopied] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(CONTACT_EMAIL);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            window.location.href = `mailto:${CONTACT_EMAIL}`;
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { name, email, message } = formData;

        if (!name.trim() || !email.trim() || !message.trim()) {
            setStatus({ type: 'error', text: 'Please fill in your name, email, and message.' });
            return;
        }

        setStatus({ type: 'submitting', text: 'Sending message...' });

        try {
            const response = await fetch('/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: encodeForm({
                    'form-name': 'contact',
                    name: name.trim(),
                    email: email.trim(),
                    message: message.trim(),
                    'bot-field': formData['bot-field'],
                }),
            });

            if (response.ok) {
                setStatus({
                    type: 'success',
                    text: 'Message sent! Thank you for reaching out — I will get back to you soon.',
                });
                setFormData({ name: '', email: '', message: '', 'bot-field': '' });
                return;
            }
            throw new Error('Netlify form submission unavailable');
        } catch {
            const subject = encodeURIComponent(`Portfolio Contact from ${name.trim()}`);
            const body = encodeURIComponent(
                `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
            );
            window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
            setStatus({
                type: 'success',
                text: `Opening your email client to contact ${CONTACT_EMAIL}.`,
            });
        }
    };

    return (
        <section id="contact" className="section contact-section" ref={ref}>
            <div className={`container contact-container ${isVisible ? 'visible' : ''}`}>
                <div className="contact-info">
                    <h2 className="section-title">Get In Touch</h2>
                    <p className="contact-desc">
                        Looking for a backend or systems software engineer, or have a project in
                        mind? Feel free to reach out—I&apos;m open to discussing engineering roles,
                        technical collaborations, and new opportunities.
                    </p>

                    <div className="contact-details">
                        <div className="contact-item">
                            <div className="contact-icon" aria-hidden="true">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="2" y="4" width="20" height="16" rx="2" />
                                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                </svg>
                            </div>
                            <div className="contact-email-row">
                                <a href={`mailto:${CONTACT_EMAIL}`} className="contact-link">
                                    {CONTACT_EMAIL}
                                </a>
                                <button
                                    type="button"
                                    className="copy-btn"
                                    onClick={handleCopyEmail}
                                    aria-label="Copy email address"
                                >
                                    {copied ? 'Copied!' : 'Copy'}
                                </button>
                            </div>
                        </div>

                        <div className="contact-item">
                            <div className="contact-icon" aria-hidden="true">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                                    <circle cx="12" cy="10" r="3" />
                                </svg>
                            </div>
                            <span>Potsdam, Germany · Remote</span>
                        </div>

                        <div className="contact-item">
                            <div className="contact-icon" aria-hidden="true">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                </svg>
                            </div>
                            <a
                                href="https://www.linkedin.com/in/miguele-moralesm/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="contact-link"
                            >
                                linkedin.com/in/miguele-moralesm
                            </a>
                        </div>
                    </div>
                </div>

                <div className="contact-form-wrapper">
                    <form
                        name="contact"
                        method="POST"
                        data-netlify="true"
                        netlify-honeypot="bot-field"
                        className="contact-form"
                        onSubmit={handleSubmit}
                        noValidate
                    >
                        <input type="hidden" name="form-name" value="contact" />
                        <p className="sr-only">
                            <label htmlFor="bot-field">
                                Don&apos;t fill this out:{' '}
                                <input
                                    id="bot-field"
                                    name="bot-field"
                                    value={formData['bot-field']}
                                    onChange={handleChange}
                                />
                            </label>
                        </p>

                        <div className="form-group">
                            <label htmlFor="contact-name" className="form-label">
                                Name
                            </label>
                            <input
                                id="contact-name"
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="form-input"
                                placeholder="Your Name"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="contact-email" className="form-label">
                                Email
                            </label>
                            <input
                                id="contact-email"
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="form-input"
                                placeholder="you@company.com"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="contact-message" className="form-label">
                                Message
                            </label>
                            <textarea
                                id="contact-message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                className="form-textarea"
                                placeholder="Tell me about the role or project..."
                                required
                            ></textarea>
                        </div>

                        {status.type !== 'idle' && (
                            <p
                                className={`form-status form-status-${status.type}`}
                                role="status"
                                aria-live="polite"
                            >
                                {status.text}
                            </p>
                        )}

                        <button
                            type="submit"
                            className="btn btn-primary submit-btn"
                            disabled={status.type === 'submitting'}
                        >
                            {status.type === 'submitting' ? 'Sending...' : 'Send Message'}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;

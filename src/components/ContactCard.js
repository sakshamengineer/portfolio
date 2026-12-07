
import React from "react";
import myimg from "./myimg.png";
import "./ContactCard.css";

const contacts = [
    {
        label: "Email",
        value: "sakshamkgupta01@gmail.com",
        href: "mailto:sakshamkgupta01@gmail.com",
        icon: "✉",
    },
    {
        label: "Phone",
        value: "+91-9911912563",
        href: "tel:+919911912563",
        icon: "☎",
    },
];

export default function ContactCard() {
    return (
        <section className="contact-section" id="contact">
            <div className="contact-wrapper">
                <header className="contact-header">
                    <span className="contact-eyebrow">
                        GET IN TOUCH
                    </span>

                    <h1>
                        Let's Connect<span>.</span>
                    </h1>

                    <p>
                        Have an interesting AI/ML project, an internship
                        opportunity, or an idea worth exploring?
                        I'd love to connect and discuss it.
                    </p>
                </header>

                <div className="contact-card">
                    <div className="contact-profile">
                        <div className="contact-image-wrapper">
                            <img
                                src={myimg}
                                alt="Saksham Gupta"
                                className="contact-image"
                            />
                        </div>

                        <h2>Saksham Gupta</h2>

                        <p className="contact-role">
                            Aspiring AI & Machine Learning Engineer
                        </p>

                        <span className="contact-status">
                            <span className="status-dot"></span>
                            Open to Learning & Opportunities
                        </span>
                    </div>

                    <div className="contact-divider"></div>

                    <div className="contact-details">
                        {contacts.map((item) => (
                            <a
                                className="contact-item"
                                href={item.href}
                                key={item.label}
                            >
                                <span className="contact-icon">
                                    {item.icon}
                                </span>

                                <span className="contact-item-text">
                                    <span className="contact-label">
                                        {item.label}
                                    </span>
                                    <span className="contact-value">
                                        {item.value}
                                    </span>
                                </span>

                                <span className="contact-arrow">
                                    ↗
                                </span>
                            </a>
                        ))}

                        <div className="contact-socials">
                            <a
                                href="https://github.com/sakshamengineer"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="contact-social-link"
                            >
                                GitHub ↗
                            </a>

                            <a
                                href="https://www.linkedin.com/in/sakshamgupta06/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="contact-social-link"
                            >
                                LinkedIn ↗
                            </a>
                        </div>
                    </div>
                </div>

                <p className="contact-footer">
                    Interested in AI, Machine Learning, or building
                    something meaningful? Let's make it happen.
                </p>
            </div>
        </section>
    );
}

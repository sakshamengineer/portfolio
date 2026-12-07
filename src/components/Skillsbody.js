
import React from "react";
import "./Skillsbody.css";

const skillGroups = [
    {
        number: "01",
        title: "AI & Machine Learning",
        description: "Building and evaluating intelligent models.",
        skills: [
            "Machine Learning",
            "Deep Learning",
            "ANN",
            "CNN",
            "RNN",
            "LSTM & GRU",
            "Scikit-learn",
            "Model Evaluation",
        ],
    },
    {
        number: "02",
        title: "Deep Learning Frameworks",
        description: "Training neural networks and deep learning models.",
        skills: [
            "PyTorch",
            "TensorFlow",
            "Keras",
            "NumPy",
            "Pandas",
        ],
    },
    {
        number: "03",
        title: "Computer Vision & GenAI",
        description: "Developing vision-based and multimodal AI applications.",
        skills: [
            "OpenCV",
            "MediaPipe",
            "Vision-Language Models",
            "Hugging Face",
            "Image Processing",
            "Visual Question Answering",
        ],
    },
    {
        number: "04",
        title: "Programming & Databases",
        description: "Writing code and working with structured data.",
        skills: [
            "Python",
            "SQL",
            "MySQL",
            "Oracle SQL",
            "JavaScript",
            "HTML & CSS",
        ],
    },
    {
        number: "05",
        title: "Backend & Deployment",
        description: "Turning models into usable applications.",
        skills: [
            "Flask",
            "FastAPI",
            "Streamlit",
            "REST APIs",
            "Git",
            "GitHub",
            "Docker",
            "Linux",
        ],
    },
    {
        number: "06",
        title: "Data Analysis & Visualization",
        description: "Exploring data and communicating insights.",
        skills: [
            "Matplotlib",
            "Seaborn",
            "Exploratory Data Analysis",
            "Data Preprocessing",
            "Feature Engineering",
        ],
    },
];

const strengths = [
    {
        symbol: "⌘",
        title: "Problem Solving",
        text: "Breaking complex problems into manageable steps.",
    },
    {
        symbol: "⌁",
        title: "Analytical Thinking",
        text: "Using data and experimentation to make decisions.",
    },
    {
        symbol: "↗",
        title: "Continuous Learning",
        text: "Exploring new techniques and improving my skills.",
    },
    {
        symbol: "◎",
        title: "Team Collaboration",
        text: "Sharing ideas and building projects together.",
    },
];

function SkillCard({ group }) {
    return (
        <article className="tech-skill-card">
            <div className="tech-card-top">
                <span className="tech-card-number">{group.number}</span>
                <span className="tech-card-mark">✳</span>
            </div>

            <h3>{group.title}</h3>
            <p className="tech-card-description">{group.description}</p>

            <div className="tech-skill-list">
                {group.skills.map((skill) => (
                    <span className="tech-skill-chip" key={skill}>
                        {skill}
                    </span>
                ))}
            </div>
        </article>
    );
}

export default function Skillsbody() {
    return (
        <section className="skills-section" id="skills">
            <div className="skills-wrapper">
                <header className="skills-header">
                    <span className="skills-eyebrow">
                        WHAT I WORK WITH
                    </span>

                    <h2>
                        My <span>Technical Arsenal</span>
                    </h2>

                    <p>
                        Technologies, frameworks, and tools I use to
                        explore AI, build intelligent applications, and
                        turn ideas into working projects.
                    </p>
                </header>

                <div className="tech-skills-grid">
                    {skillGroups.map((group) => (
                        <SkillCard key={group.number} group={group} />
                    ))}
                </div>

                <div className="strengths-section">
                    <div className="strengths-heading">
                        <span className="skills-eyebrow">
                            BEYOND THE CODE
                        </span>
                        <h2>How I <span>Work</span></h2>
                    </div>

                    <div className="strengths-grid">
                        {strengths.map((strength) => (
                            <article
                                className="strength-card"
                                key={strength.title}
                            >
                                <span className="strength-symbol">
                                    {strength.symbol}
                                </span>
                                <h3>{strength.title}</h3>
                                <p>{strength.text}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

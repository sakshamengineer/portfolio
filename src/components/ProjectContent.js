
import React, { useState } from "react";
import "./ProjectContent.css";

import carbonzero from "../Project_images/carbonzero.jpg";
import FaceDetector from "../Project_images/FaceDetector.png";
import Snaptoon from "../Project_images/snaptoon.png";
import VisionFx from "../Project_images/VisionFX.png";
import FoodSaver from "../Project_images/FoodSaver.jpg";
import Aimouse from "../Project_images/AIMouse.png";
import Aipainter from "../Project_images/AiPainter.png";
import GestureVolume from "../Project_images/GestureControl.png";
import jobrecommender from "../Project_images/jobrecommender.png";

const projects = [
  {
    name: "Job Role Recommender",
    category: "Machine Learning",
    description:
      "Recommends suitable job roles based on a candidate's skills and provides personalized career roadmaps.",
    image: jobrecommender,
    technologies: [
      "Python",
      "Scikit-learn",
      "Streamlit",
      "Machine Learning",
    ],
    demo: "https://jobrolerecommender.streamlit.app/",
    code: null,
    featured: true,
  },

  {
    name: "AERIS",
    category: "Generative AI",
    description:
      "An AI-powered vision-language assistant for remote sensing, designed for satellite image question answering, captioning, grounding, and image analysis.",
    image: null,
    technologies: [
      "Python",
      "PyTorch",
      "VLMs",
      "Hugging Face",
      "FastAPI",
    ],
    demo: null,
    code: "https://github.com/sakshamengineer/AERIS",
    featured: true,
  },

  {
    name: "FaceDetector",
    category: "Computer Vision",
    description:
      "A computer vision application that detects faces from images or a live camera feed.",
    image: FaceDetector,
    technologies: ["Python", "OpenCV", "Streamlit"],
    demo: "https://facedetectorr.streamlit.app/",
    code: "https://github.com/sakshamengineer/FaceDetector",
  },

  {
    name: "Snaptoon",
    category: "Computer Vision",
    description:
      "Transforms photographs into stylized cartoon-like images using image processing techniques.",
    image: Snaptoon,
    technologies: [
      "Python",
      "OpenCV",
      "Streamlit",
      "Image Processing",
    ],
    demo: "https://snaptoon.streamlit.app/",
    code: "https://github.com/sakshamengineer/cartoonifyimage",
  },

  {
    name: "VisionFX",
    category: "Computer Vision",
    description:
      "An interactive image-processing application featuring grayscale conversion, cartoonification, pencil sketches, and color detection.",
    image: VisionFx,
    technologies: ["Python", "OpenCV", "Streamlit"],
    demo: "https://visionfx.streamlit.app/",
    code: "https://github.com/sakshamengineer/VisonFx",
  },

  {
    name: "AI Virtual Mouse",
    category: "Computer Vision",
    description:
      "Controls mouse movement through webcam-based hand tracking and gesture recognition.",
    image: Aimouse,
    technologies: ["Python", "OpenCV", "MediaPipe", "AutoPy"],
    demo: null,
    code: "https://github.com/sakshamengineer/AI-Virtual-Mouse",
  },

  {
    name: "AI Virtual Painter",
    category: "Computer Vision",
    description:
      "Draws on a virtual canvas using hand gestures tracked through a webcam.",
    image: Aipainter,
    technologies: ["Python", "OpenCV", "MediaPipe", "NumPy"],
    demo: null,
    code: "https://github.com/sakshamengineer/AI-Virtual-Painter",
  },

  {
    name: "Gesture Volume Control",
    category: "Computer Vision",
    description:
      "Adjusts system volume using hand gestures detected through a webcam.",
    image: GestureVolume,
    technologies: ["Python", "OpenCV", "MediaPipe"],
    demo: null,
    code: "https://github.com/sakshamengineer/GestureVolumeControl",
  },

  {
    name: "Carbon-Zero",
    category: "Web Development",
    description:
      "A sustainability-focused application that estimates carbon footprints and encourages lower-emission choices.",
    image: carbonzero,
    technologies: ["HTML", "CSS", "JavaScript"],
    demo: "https://carbonxero.netlify.app/",
    code: "https://github.com/sakshamengineer/Carbon-zero",
  },

  {
    name: "FoodSaver",
    category: "Web Development",
    description:
      "Connects users with local restaurants offering surplus food at discounted prices to help reduce food waste.",
    image: FoodSaver,
    technologies: ["HTML", "CSS", "JavaScript"],
    demo: "https://sakshamengineer.github.io/FoodSaver/",
    code: "https://github.com/sakshamengineer/FoodSaver",
  },
];

const filters = [
  "All",
  "Machine Learning",
  "Generative AI",
  "Computer Vision",
  "Web Development",
];

function ProjectCard({ project, index }) {
  return (
    <article
      className={`project-card ${
        project.featured ? "featured-project" : ""
      }`}
      style={{ "--card-index": index }}
    >
      <div className="project-image">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.name} project preview`}
            loading="lazy"
          />
        ) : (
          <div className="project-image-placeholder">
            <span>AI</span>
            <small>VISION · LANGUAGE · SATELLITE</small>
          </div>
        )}

        <span className="project-category">
          {project.category}
        </span>
      </div>

      <div className="project-info">
        <div className="project-title-row">
          <h3>{project.name}</h3>

          {project.featured && (
            <span className="project-featured-label">
              Featured
            </span>
          )}
        </div>

        <p className="project-description">
          {project.description}
        </p>

        <div className="project-tech">
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>

        <div className="project-actions">
          {project.demo && (
            <a
              className="project-button project-button-primary"
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Demo <span>↗</span>
            </a>
          )}

          {project.code && (
            <a
              className="project-button project-button-secondary"
              href={project.code}
              target="_blank"
              rel="noopener noreferrer"
            >
              Source Code <span>↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function ProjectContent() {
  const [activeFilter, setActiveFilter] = useState("All");

  const visibleProjects =
    activeFilter === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter
        );

  return (
    <section className="projects-section" id="projects">
      <div className="projects-wrapper">
        <header className="projects-header">
          <span className="projects-eyebrow">
            WHAT I'VE BEEN BUILDING
          </span>

          <h1>
            My <span>Projects</span>
          </h1>

          <p>
            A collection of applications and experiments exploring
            AI, machine learning, computer vision, and software
            development.
          </p>
        </header>

        <div
          className="project-filters"
          aria-label="Filter projects"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={`project-filter ${
                activeFilter === filter ? "active" : ""
              }`}
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project, index) => (
            <ProjectCard
              key={project.name}
              project={project}
              index={index}
            />
          ))}
        </div>

        <div className="projects-footer">
          <p>More experiments, more things to build.</p>

          <a
            href="https://github.com/sakshamengineer"
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore my GitHub <span>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

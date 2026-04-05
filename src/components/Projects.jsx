"use client";

import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

const projects = [
    {
        title: "Empliance",
        description: "Compliance Management Tool for Finance Industry for regulatory compliance.",
        tags: ["Angular", "Node.js", "MongoDB", "AI"],
        gradient: "linear-gradient(135deg, #8C52FF 0%, #3D1F6D 100%)",
    },
    {
        title: "AI Bilingual Article Generator",
        description: "AI-powered article generator leveraging machine learning algorithms for intelligent content generation with the image and meta data.",
        tags: ["Python", "Machine Learning", "Next.js", "Node.js", "MongoDB"],
        gradient: "linear-gradient(135deg, #8C52FF 0%, #3D1F6D 100%)",
    },
    {
        title: "Order Bharat",
        description: "E-commerce platform for local businesses to sell their products online.",
        tags: ["React", "Node.js", "PHP"],
        gradient: "linear-gradient(135deg, #FF6B6B 0%, #8C52FF 100%)",
    },
    {
        title: "All in One",
        description: "All in One Homecare solutions for scheduling billing and other tasks.",
        tags: ["Angular", ".NET Core", "SQL Server"],
        gradient: "linear-gradient(135deg, #FFB852 0%, #6D3D1F 100%)",
    },
    {
        title: "News Website",
        description: "Web-based news application integrated with News API for real-time content delivery",
        tags: ["React", "API", "Frontend"],
        gradient: "linear-gradient(135deg, #52FFB8 0%, #1F6D4D 100%)",
    }
];

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.1 },
    },
};

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Projects() {
    return (
        <section className="section" id="projects">
            <div className="section-header">
                <p className="section-label">Portfolio</p>
                <h2 className="section-title">
                    Recent Projects and <span className="accent">Achievements</span>
                </h2>
            </div>

            <motion.div
                className="projects-grid"
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
            >
                {projects.map((project, i) => (
                    <motion.div className="project-card" key={i} variants={item}>
                        <div
                            className="project-card-img"
                            style={{
                                background: project.gradient,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: "2rem",
                                fontWeight: "800",
                                color: "rgba(255,255,255,0.8)",
                                letterSpacing: "-0.02em",
                                position: "relative",
                            }}
                        >
                            <span style={{ zIndex: 1 }}>{project.title}</span>
                            <div
                                style={{
                                    position: "absolute",
                                    top: 12,
                                    right: 12,
                                    width: 32,
                                    height: 32,
                                    background: "rgba(0,0,0,0.3)",
                                    borderRadius: "50%",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontSize: "0.9rem",
                                    color: "white",
                                }}
                            >
                                <FiArrowUpRight />
                            </div>
                        </div>
                        <div className="project-card-content">
                            <h3 className="project-card-title">{project.title}</h3>
                            <p className="project-card-desc">{project.description}</p>
                            <div className="project-card-tags">
                                {project.tags.map((tag, j) => (
                                    <span className="project-tag" key={j}>
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}

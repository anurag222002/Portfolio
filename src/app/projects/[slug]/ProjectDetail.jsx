"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FiArrowLeft, FiExternalLink, FiGithub } from "react-icons/fi";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";

export default function ProjectDetail({ project, otherProjects }) {
    return (
        <>
            <Navbar />
            <div className="app-container">
                <Sidebar />
                <main className="main-content">
                    {/* Back Link */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4 }}
                    >
                        <Link href="/#projects" className="back-link" id="back-to-projects">
                            <FiArrowLeft />
                            <span>All Projects</span>
                        </Link>
                    </motion.div>

                    {/* Project Hero - with image */}
                    <motion.div
                        className="project-detail-hero"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        <div className="project-detail-img">
                            {project.image ? (
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    style={{
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "cover",
                                        display: "block",
                                    }}
                                />
                            ) : (
                                <div
                                    style={{
                                        background: project.gradient,
                                        width: "100%",
                                        height: "100%",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                    }}
                                >
                                    <span className="project-detail-img-title">{project.title}</span>
                                </div>
                            )}
                        </div>
                    </motion.div>

                    {/* Project Title & Category */}
                    <motion.div
                        className="project-detail-header"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <h1 className="project-detail-title">{project.title}</h1>
                        <p className="project-detail-category">{project.category}</p>
                    </motion.div>

                    {/* Tags */}
                    <motion.div
                        className="project-detail-tags"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.25 }}
                    >
                        {project.tags.map((tag, i) => (
                            <span className="project-detail-tag" key={i}>
                                {tag}
                            </span>
                        ))}
                    </motion.div>

                    {/* Description */}
                    <motion.div
                        className="project-detail-body"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                    >
                        <p className="project-detail-description">{project.fullDescription}</p>
                    </motion.div>

                    {/* Action Buttons */}
                    {(project.liveLink || project.githubLink) && (
                        <motion.div
                            className="project-detail-actions"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.35 }}
                        >
                            {project.liveLink && (
                                <a
                                    href={project.liveLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-primary project-action-btn"
                                    id="view-live-btn"
                                >
                                    <FiExternalLink />
                                    View Live
                                </a>
                            )}
                            {project.githubLink && (
                                <a
                                    href={project.githubLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-secondary project-action-btn"
                                    id="view-code-btn"
                                >
                                    <FiGithub />
                                    View Code
                                </a>
                            )}
                        </motion.div>
                    )}

                    {/* Highlights / Sections */}
                    <motion.div
                        className="project-detail-highlights"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                    >
                        {project.highlights.map((highlight, i) => (
                            <div className="project-highlight-card" key={i}>
                                <h3 className="project-highlight-title">{highlight.title}</h3>
                                <p className="project-highlight-desc">{highlight.desc}</p>
                            </div>
                        ))}
                    </motion.div>

                    {/* More Projects */}
                    {otherProjects.length > 0 && (
                        <motion.section
                            className="section project-more-section"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.5 }}
                        >
                            <div className="section-header">
                                <h2 className="section-title">More Projects</h2>
                            </div>
                            <div className="projects-grid">
                                {otherProjects.map((p, i) => (
                                    <Link
                                        href={`/projects/${p.slug}`}
                                        className="project-card-link"
                                        key={i}
                                        id={`more-project-${p.slug}`}
                                    >
                                        <div className="project-card">
                                            <div className="project-card-img-wrap">
                                                {p.image ? (
                                                    <img
                                                        src={p.image}
                                                        alt={p.title}
                                                        className="project-card-img"
                                                    />
                                                ) : (
                                                    <div
                                                        style={{
                                                            background: p.gradient,
                                                            width: "100%",
                                                            height: "100%",
                                                            display: "flex",
                                                            alignItems: "center",
                                                            justifyContent: "center",
                                                            fontSize: "2rem",
                                                            fontWeight: "800",
                                                            color: "rgba(255,255,255,0.8)",
                                                        }}
                                                    >
                                                        {p.title}
                                                    </div>
                                                )}
                                            </div>
                                            <div className="project-card-content">
                                                <h3 className="project-card-title">{p.title}</h3>
                                                <p className="project-card-desc">{p.category}</p>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </motion.section>
                    )}

                    {/* CTA */}
                    <motion.div
                        className="cta-section"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                    >
                        <h2 className="cta-title">Let&apos;s collaborate</h2>
                        <p className="cta-subtitle">
                            Interested in working together? Let&apos;s create something amazing.
                        </p>
                        <a href="mailto:anuraggupta0990@gmail.com" className="btn-primary" id="project-cta-btn">
                            Get in Touch
                        </a>
                    </motion.div>

                    {/* Footer */}
                    <footer className="footer">
                        <p className="footer-text">
                            © {new Date().getFullYear()} Anurag Gupta. All rights reserved.
                        </p>
                    </footer>
                </main>
            </div>
        </>
    );
}

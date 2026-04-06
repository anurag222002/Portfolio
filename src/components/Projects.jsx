"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { projects } from "@/data/projects";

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
                    <motion.div key={i} variants={item}>
                        <Link
                            href={`/projects/${project.slug}`}
                            className="project-card-link"
                            id={`project-card-${project.slug}`}
                        >
                            <div className="project-card">
                                <div className="project-card-img-wrap">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="project-card-img"
                                    />
                                </div>
                                <div className="project-card-content">
                                    <h3 className="project-card-title">{project.title}</h3>
                                    <p className="project-card-desc">{project.category}</p>
                                </div>
                            </div>
                        </Link>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}

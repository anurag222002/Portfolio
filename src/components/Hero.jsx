"use client";

import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

const stats = [
    { number: "3+", label: "Years of Experience" },
    { number: "10+", label: "Projects Completed" },
    { number: "10+", label: "Clients" },
];

const techStack = [
    "Angular",
    "React",
    "Next.js",
    "Node.js",
    ".NET",
    "Python",
];

export default function Hero() {
    return (
        <section className="hero section" id="home">
            {/* Headline */}
            <motion.h1
                className="hero-headline"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
            >
                Turning ideas into experiences that are not just built to work,{" "}
                <span className="accent">but designed to be felt</span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
                className="hero-subtext"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            >
                I believe great products are not just built—they are carefully crafted.
                Blending logic with creativity to deliver solutions that are scalable, intuitive, and impactful..
            </motion.p>

            {/* Actions */}
            <motion.div
                className="hero-actions"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            >
                <a href="#contact" className="btn-primary">
                    Let&apos;s Talk
                </a>
                <a href="#projects" className="hero-link">
                    My Work <FiArrowRight />
                </a>
            </motion.div>

            {/* Stats */}
            <motion.div
                className="stats-grid"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.45, ease: "easeOut" }}
            >
                {stats.map((stat, i) => (
                    <div className="stat-card" key={i}>
                        <div className="stat-number">{stat.number}</div>
                        <div className="stat-label">{stat.label}</div>
                    </div>
                ))}
            </motion.div>

            {/* Partners */}
            <motion.div
                className="partners"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
            >
                <p className="partners-label">
                    Technologies I work with every day
                </p>
                <div className="partners-logos">
                    {techStack.map((name, i) => (
                        <div className="partner-logo" key={i}>
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <rect x="3" y="3" width="18" height="18" rx="4" />
                                <circle cx="12" cy="12" r="4" />
                            </svg>
                            {name}
                        </div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}

"use client";

import { motion } from "framer-motion";
import {
    FiLayout,
    FiCode,
    FiDatabase,
    FiCpu,
    FiTerminal,
    FiGlobe,
} from "react-icons/fi";

const tools = [
    {
        name: "React",
        description: "Building dynamic and interactive user interfaces",
        icon: FiLayout,
    },
    {
        name: "Next.js",
        description: "Full-stack React framework for production apps",
        icon: FiGlobe,
    },
    {
        name: "Angular",
        description: "Enterprise-grade applications & backend services",
        icon: FiCode,
    },
    {
        name: "Node.js",
        description: "Server-side JavaScript runtime for building scalable backend applications",
        icon: FiTerminal,
    },
    {
        name: "ASP.NET Core",
        description: "Cross-platform, high-performance, open-source framework for building modern web applications and services",
        icon: FiCode,
    },
    {
        name: "Python",
        description: "Machine learning, data science & backend development",
        icon: FiTerminal,
    },
    {
        name: "React Native",
        description: "Cross-platform mobile development framework",
        icon: FiGlobe,
    },
    {
        name: "MongoDB",
        description: "NoSQL database for flexible data storage",
        icon: FiCpu,
    },
    {
        name: "PHP",
        description: "Server-side scripting language for web development",
        icon: FiCode,
    },
    {
        name: "MySQL",
        description: "Relational database management system for structured data storage and management",
        icon: FiDatabase,
    },
    {
        name: "SQL Server",
        description: "Relational database management system for structured data storage and management",
        icon: FiDatabase,
    },
    {
        name: "PostgreSQL",
        description: "Relational database management system for structured data storage and management",
        icon: FiDatabase,
    },
    {
        name: "AWS",
        description: "Cloud computing platform for building and deploying applications",
        icon: FiGlobe,
    },
    {
        name: "Azure",
        description: "Cloud computing platform for building and deploying applications",
        icon: FiGlobe,
    }

];

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.08 },
    },
};

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Tools() {
    return (
        <section className="section" id="tools">
            <div className="section-header">
                <p className="section-label">Tech Stack</p>
                <h2 className="section-title">
                    Technologies I Build{" "}
                    <span className="accent">With</span>
                </h2>
            </div>

            <motion.div
                className="tools-grid"
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
            >
                {tools.map((tool, i) => (
                    <motion.div className="tool-card" key={i} variants={item}>
                        <div className="tool-icon-wrapper">
                            <tool.icon />
                        </div>
                        <div className="tool-info">
                            <h4>{tool.name}</h4>
                            <p>{tool.description}</p>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}

"use client";

import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

const posts = [
    {
        title: "Data Science — Infosys Springboard",
        date: "March 2024",
        gradient: "linear-gradient(135deg, #8C52FF 0%, #3D1F6D 100%)",
        //link: "https://drive.google.com/file/d/13zqcBYVzXJK9wRFu0t7O7e3wWRFZRNYI/view", // TODO: Replace with your actual certificate URL
    },
    {
        title: "Python — IIT Bombay",
        date: "October 2022",
        gradient: "linear-gradient(135deg, #FF6B6B 0%, #993F3F 100%)",
        //link: "https://drive.google.com/file/d/1DxvhuTKZWRvJFjnnwPAv6EX30H5rGp-4/view", // TODO: Replace with your actual certificate URL
    },
    {
        title: "Python — Microsoft",
        date: "January 2022",
        gradient: "linear-gradient(135deg, #52FFB8 0%, #1F6D4D 100%)",
        //link: "https://drive.google.com/file/d/1oeDJ4sOQlJUMOVD4KkMF_hmegTtK0rHY/view", // TODO: Replace with your actual certificate URL
    },
    {
        title: "Java Business Application — IIT Bombay",
        date: "May 2022",
        gradient: "linear-gradient(135deg, #FFB852 0%, #6D4D1F 100%)",
        //link: "https://drive.google.com/file/d/1C0Ic1cm7qVQfYlt6tMGBLduODQMcOvDW/view", // TODO: Replace with your actual certificate URL
    },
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

export default function Blog() {
    return (
        <section className="section" id="blog">
            <div className="section-header">
                <p className="section-label">Certifications</p>
                <h2 className="section-title">
                    Professional <span className="accent">Certifications</span>
                </h2>
            </div>

            <motion.div
                className="blog-grid"
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
            >
                {posts.map((post, i) => (
                    <motion.div className="blog-card" key={i} variants={item}>
                        <div
                            className="blog-card-img"
                            style={{
                                background: post.gradient,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                padding: "20px",
                            }}
                        >
                            <span
                                style={{
                                    fontSize: "1rem",
                                    fontWeight: "700",
                                    color: "rgba(255,255,255,0.6)",
                                    textAlign: "center",
                                }}
                            >
                                {post.title}
                            </span>
                        </div>
                        <div className="blog-card-content">
                            <p className="blog-card-date">{post.date}</p>
                            <h3 className="blog-card-title">{post.title}</h3>
                            {/* <a href={post.link} target="_blank" rel="noopener noreferrer" className="blog-card-link">
                                View Certificate <FiArrowRight />
                            </a> */}
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}

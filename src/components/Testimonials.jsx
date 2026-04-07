"use client";

import { motion } from "framer-motion";
import { FiStar } from "react-icons/fi";

const testimonials = [
    {
        name: "Anubhav Chugha",
        role: "Director, Empliance",
        quote:
            "Anurag delivered an outstanding product that exceeded our expectations. His attention to detail and creative problem-solving made the entire process seamless.",
        rating: 5,
        initials: "AC",
        color: "#8C52FF",
    },
    {
        name: "Santosh Kumar Das",
        role: "Manager, CN Infoline",
        quote:
            "Working with Anurag was a game-changer for our startup. He understood our vision immediately and translated it into a beautiful, functional application.",
        rating: 5,
        initials: "SD",
        color: "#FF6B6B",
    },
    {
        name: "Abhishek Kumar",
        role: "Founder, Samvida Law",
        quote:
            "The level of professionalism and expertise Anurag brings to every project is remarkable. He consistently delivers work that sets new standards.",
        rating: 5,
        initials: "AK",
        color: "#52FFB8",
    },
    {
        name: "Koushik Dey",
        role: "CEO, Dey Communication",
        quote:
            "Anurag's technical skills and innovative approach made him an invaluable asset to our team. His ability to deliver high-quality solutions under tight deadlines is truly impressive.",
        rating: 5,
        initials: "KD",
        color: "#FFD700",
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

export default function Testimonials() {
    return (
        <section className="section" id="testimonials">
            <div className="section-header">
                <p className="section-label">Testimonials</p>
                <h2 className="section-title">
                    What Clients Say About My <span className="accent">Work</span>
                </h2>
            </div>

            <motion.div
                className="testimonials-grid"
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
            >
                {testimonials.map((t, i) => (
                    <motion.div className="testimonial-card" key={i} variants={item}>
                        <div className="testimonial-stars">
                            {Array.from({ length: t.rating }).map((_, j) => (
                                <FiStar key={j} fill="#FFD700" stroke="#FFD700" />
                            ))}
                        </div>
                        <p className="testimonial-quote">&ldquo;{t.quote}&rdquo;</p>
                        <div className="testimonial-author">
                            <div
                                className="testimonial-avatar"
                                style={{
                                    background: `linear-gradient(135deg, ${t.color}, ${t.color}88)`,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontSize: "0.8rem",
                                    fontWeight: "700",
                                    color: "white",
                                }}
                            >
                                {t.initials}
                            </div>
                            <div>
                                <div className="testimonial-name">{t.name}</div>
                                <div className="testimonial-role">{t.role}</div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}

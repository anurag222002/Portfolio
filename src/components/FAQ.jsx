"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus } from "react-icons/fi";

const faqs = [
    {
        question: "What is your development process?",
        answer:
            "My development process starts with understanding your business goals and requirements. I then move through research, architecture design, implementation, testing, and deployment. I follow agile practices to keep you involved at every stage.",
    },
    {
        question: "What is your typical turnaround time?",
        answer:
            "Project timelines vary depending on scope and complexity. A typical web application takes 2-4 weeks, while larger enterprise solutions may take 6-12 weeks. I always provide a detailed timeline during our initial discussion.",
    },
    {
        question: "Do you offer ongoing support after launch?",
        answer:
            "Yes, I offer post-launch support that includes bug fixes, performance monitoring, feature enhancements, and maintenance. I believe in building long-term relationships and ensuring your product continues to perform at its best.",
    },
    {
        question: "How do you manage deadlines and project delivery?",
        answer:
            "I break projects into manageable milestones and follow a structured workflow. This helps me track progress effectively, meet deadlines, and deliver high-quality results on time without compromising quality.",
    },
    {
        question: "How do you handle project communication and updates?",
        answer:
            "I maintain clear and consistent communication throughout the project. I provide regular updates, share progress, and stay available for discussions to ensure transparency and alignment at every stage.",
    },
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="section" id="faq">
            <div className="section-header">
                <p className="section-label">FAQ</p>
                <h2 className="section-title">
                    Frequently Asked <span className="accent">Questions</span>
                </h2>
            </div>

            <div className="faq-list">
                {faqs.map((faq, i) => (
                    <motion.div
                        className={`faq-item ${openIndex === i ? "open" : ""}`}
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: i * 0.05 }}
                    >
                        <button className="faq-question" onClick={() => toggleFAQ(i)}>
                            <span>{faq.question}</span>
                            <FiPlus size={18} />
                        </button>
                        <AnimatePresence>
                            {openIndex === i && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.3, ease: "easeInOut" }}
                                    style={{ overflow: "hidden" }}
                                >
                                    <p className="faq-answer">{faq.answer}</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}

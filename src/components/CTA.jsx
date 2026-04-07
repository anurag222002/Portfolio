"use client";

import { motion } from "framer-motion";
import { FiMail } from "react-icons/fi";

export default function CTA() {
    return (
        <motion.section
            className="cta-section"
            id="contact"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
        >
            <h2 className="cta-title">
                Let&apos;s <span className="accent">Collaborate</span>
            </h2>
            <p className="cta-subtitle">
                Have a project in mind? Let&apos;s work together to create something
                extraordinary.
            </p>
            <a href="mailto:anuraggupta0990@gmail.com" className="btn-primary">
                <FiMail />
                Get in Touch
            </a>
        </motion.section>
    );
}

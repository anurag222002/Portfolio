"use client";

import { useState } from "react";
import {
    FiHome,
    FiGrid,
    FiTool,
    FiBriefcase,
    FiFileText,
    FiMail,
} from "react-icons/fi";

const navItems = [
    { id: "home", icon: FiHome, label: "Home", href: "#home" },
    { id: "projects", icon: FiGrid, label: "Projects", href: "#projects" },
    { id: "tools", icon: FiTool, label: "Skills", href: "#tools" },
    { id: "experience", icon: FiBriefcase, label: "Experience", href: "#testimonials" },
    { id: "blog", icon: FiFileText, label: "Certifications", href: "#blog" },
    { id: "contact", icon: FiMail, label: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [active, setActive] = useState("home");

    const handleClick = (id) => {
        setActive(id);
    };

    return (
        <nav className="floating-nav">
            {navItems.map(({ id, icon: Icon, label, href }) => (
                <a
                    key={id}
                    href={href}
                    className={`nav-icon ${active === id ? "active" : ""}`}
                    title={label}
                    onClick={() => handleClick(id)}
                >
                    <Icon />
                </a>
            ))}
        </nav>
    );
}

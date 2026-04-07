"use client";

import {
    FiLinkedin,
    FiGithub,
    FiGlobe,
    FiMail,
    FiMapPin,
} from "react-icons/fi";

export default function Sidebar() {
    return (
        <aside className="sidebar-wrapper">
            <div className="sidebar">
                {/* Profile Image — large like the reference */}
                <div className="sidebar-profile-img-wrapper">
                    <div className="sidebar-profile-glow"></div>
                    <div className="sidebar-profile-img">
                        <img 
                            src="/projects/profile.png" 
                            alt="Anurag Gupta" 
                        />
                    </div>
                </div>

                {/* Name & Title */}
                <h2 className="sidebar-name">Anurag Gupta</h2>
                <p className="sidebar-title">Full Stack Developer</p>

                {/* Location */}
                <div className="sidebar-location">
                    <FiMapPin />
                    <span>Chandigarh, India</span>
                </div>

                {/* Social Icons */}
                <div className="sidebar-socials">
                    <a href="https://www.linkedin.com/in/anurag-gupta2002/" target="_blank" rel="noopener noreferrer" className="sidebar-social-icon" title="LinkedIn">
                        <FiLinkedin />
                    </a>
                    <a href="https://github.com/anurag222002" target="_blank" rel="noopener noreferrer" className="sidebar-social-icon" title="GitHub">
                        <FiGithub />
                    </a>
                    <a href="https://anurag222002.github.io/My-Portfolio/" target="_blank" rel="noopener noreferrer" className="sidebar-social-icon" title="Portfolio">
                        <FiGlobe />
                    </a>
                    <a href="mailto:anuraggupta0990@gmail.com" className="sidebar-social-icon" title="Email">
                        <FiMail />
                    </a>
                </div>

                {/* CTA */}
                <a href="mailto:anuraggupta0990@gmail.com" className="btn-primary">
                    Let&apos;s Talk
                </a>
            </div>
        </aside>
    );
}

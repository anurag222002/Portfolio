export default function Footer() {
    return (
        <footer className="footer">
            <p className="footer-text">
                © {new Date().getFullYear()} Anurag Gupta. All rights reserved.
            </p>
            <div className="footer-links">
                <a href="#" className="footer-link">
                    Privacy Policy
                </a>
                <a href="#" className="footer-link">
                    Terms of Service
                </a>
                <a href="#" className="footer-link">
                    Sitemap
                </a>
            </div>
        </footer>
    );
}

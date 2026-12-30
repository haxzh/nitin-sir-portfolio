import Link from "next/link";
const currentYear = new Date().getFullYear();
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-main">
          <div className="footer-identity">
            <a className="footer-brand" href="#home">
              <strong>DR. NITTIN K.A.</strong>
              <span>ONEX GROUP</span>
            </a>
            <p>Building global legacies with a presence across Canada, India and the UAE.</p>
            {/* <a className="footer-contact-link" href="#contact">
              Get in touch <span aria-hidden="true">↗</span>
            </a> */}
          </div>

          <div className="footer-social">
            <span className="footer-social-title">Connect with us</span>
            <div className="footer-social-icons" aria-label="Social media links">
              <a
                className="footer-social-icon"
                href="https://x.com/nitin5512"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Dr. Nittin K.A. on X"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.901 1.153h3.68l-8.04 9.19 9.457 12.504h-7.406l-5.8-7.584-6.64 7.584H.467l8.6-9.83L0 1.153h7.594l5.243 6.93zm-1.29 19.494h2.039L6.486 3.238H4.298z" />
                </svg>
              </a>
              <a
                className="footer-social-icon"
                href="https://www.linkedin.com/in/nittinka"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Dr. Nittin K.A. on LinkedIn"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.327-.027-3.036-1.85-3.036-1.853 0-2.136 1.445-2.136 2.939v5.666H9.353V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM7.119 20.452H3.554V9h3.565v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {currentYear} ONEX Group. All rights reserved.</span>
          <div className="footer-legal">
            <span>Disclaimer</span>

            <Link href="/privacy-policy" className="your-existing-class">
            <span>Privacy Policy</span>
            </Link>
          </div>
        </div>
      </div>

      <a className="footer-back-to-top" href="#home" aria-label="Back to top">
        <span aria-hidden="true">↑</span>
      </a>
    </footer>
  );
}

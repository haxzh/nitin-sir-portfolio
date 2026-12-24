const socialMarks = [
  { label: "Facebook", mark: "f" },
  { label: "X", mark: "𝕏" },
  { label: "Instagram", mark: "◎" },
  { label: "LinkedIn", mark: "in" },
];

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
            <a className="footer-contact-link" href="#contact">
              Get in touch <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="footer-social">
            <span className="footer-social-title">Connect with us</span>
            <div className="footer-social-icons" aria-label="Social media links">
              {socialMarks.map(({ label, mark }) => (
                <span className="footer-social-icon" aria-label={label} key={label}>
                  {mark}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {currentYear} ONEX Group. All rights reserved.</span>
          <div className="footer-legal">
            <span>Disclaimer</span>
            <span>Privacy Policy</span>
          </div>
        </div>
      </div>

      <a className="footer-back-to-top" href="#home" aria-label="Back to top">
        <span aria-hidden="true">↑</span>
      </a>
    </footer>
  );
}

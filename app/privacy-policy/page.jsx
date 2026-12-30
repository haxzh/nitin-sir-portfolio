
import Footer from "../_components/Footer";
import Navbar from "../_components/Navbar/page";

export const metadata = {
  title: "Privacy Policy | Dr. Nittin K.A.",
  description:
    "Read the Privacy Policy for the official website of Dr. Nittin K.A. and ONEX Group.",
  robots: {
    index: true,
    follow: true,
  },
};

const sections = [
  {
    title: "1. Introduction",
    content: (
      <>
        <p>
          Welcome to the official website of Dr. Nittin K.A. This website
          presents professional information, leadership, achievements,
          business activities and initiatives associated with ONEX Group.
        </p>
        <p>
          We respect your privacy and are committed to handling personal
          information responsibly. This Privacy Policy explains what
          information may be collected, how it may be used, and the choices
          available to visitors.
        </p>
      </>
    ),
  },
  {
    title: "2. Information We May Collect",
    content: (
      <>
        <p>Depending on how you interact with this website, we may collect:</p>
        <ul>
          <li>
            <strong>Contact information:</strong> Name, email address,
            telephone number and message details when voluntarily submitted
            through a contact or enquiry form.
          </li>
          <li>
            <strong>Technical information:</strong> IP address, browser type,
            device information, operating system and general server logs.
          </li>
          <li>
            <strong>Website usage information:</strong> Pages visited,
            navigation activity, referral sources and interaction data,
            where analytics tools are enabled.
          </li>
          <li>
            <strong>Communication information:</strong> Information you
            voluntarily provide when contacting us through email or other
            communication channels.
          </li>
        </ul>
        <p>
          We do not intentionally request sensitive personal information
          through this portfolio website.
        </p>
      </>
    ),
  },
  {
    title: "3. How We Use Your Information",
    content: (
      <>
        <p>Information may be used for the following purposes:</p>
        <ul>
          <li>Responding to enquiries and professional communications.</li>
          <li>Providing information about business activities and initiatives.</li>
          <li>Operating, maintaining and improving the website.</li>
          <li>Understanding website traffic and visitor engagement.</li>
          <li>Protecting the website against spam, fraud and security threats.</li>
          <li>Meeting applicable legal and regulatory obligations.</li>
        </ul>
        <p>
          We use personal information only for relevant purposes and
          in accordance with applicable privacy laws.
        </p>
      </>
    ),
  },
  {
    title: "4. Cookies and Similar Technologies",
    content: (
      <>
        <p>
          This website may use cookies and similar technologies to support
          essential website functionality, remember preferences and
          understand visitor interactions.
        </p>
        <p>
          If analytics or other optional tracking technologies are enabled,
          they may collect information about how visitors use the website.
          Where required by applicable law, consent will be requested before
          using non-essential cookies.
        </p>
        <p>
          You can manage or disable cookies through your browser settings.
          Disabling certain cookies may affect some website functionality.
        </p>
      </>
    ),
  },
  {
    title: "5. Third-Party Websites and Services",
    content: (
      <>
        <p>
          This portfolio may contain links to external websites associated
          with ONEX Group and its business activities, including real estate,
          education, hospitality, financial services, property management,
          digital assets, events and consulting.
        </p>
        <p>
          These external websites may have their own privacy policies,
          cookie practices and terms of use. Once you leave this website,
          their privacy practices will apply.
        </p>
        <p>
          We are not responsible for the privacy practices, content or
          security of independent third-party websites.
        </p>
      </>
    ),
  },
  {
    title: "6. Sharing of Information",
    content: (
      <>
        <p>
          We do not make personal information publicly available through
          this policy or portfolio.
        </p>
        <p>
          Personal information may be shared with service providers who
          support website hosting, maintenance, security, analytics or
          communications, where necessary and subject to appropriate
          safeguards.
        </p>
        <p>
          Information may also be disclosed where required by law, legal
          process, regulatory authorities or to protect legitimate rights
          and security.
        </p>
      </>
    ),
  },
  {
    title: "7. Data Security",
    content: (
      <>
        <p>
          Reasonable technical and organisational measures are used to
          help protect information against unauthorised access, alteration,
          disclosure or destruction.
        </p>
        <p>
          However, no internet transmission or electronic storage system
          can be guaranteed to be completely secure.
        </p>
      </>
    ),
  },
  {
    title: "8. Data Retention",
    content: (
      <>
        <p>
          Personal information is retained only for as long as reasonably
          necessary to fulfil the purposes described in this policy,
          respond to enquiries, maintain appropriate records and meet
          applicable legal obligations.
        </p>
        <p>
          Information that is no longer required will be securely deleted
          or anonymised where reasonably practicable.
        </p>
      </>
    ),
  },
  {
    title: "9. International Data Transfers",
    content: (
      <>
        <p>
          ONEX Group has an international business presence, including
          Canada, India and the United Arab Emirates. Website service
          providers may also operate in other countries.
        </p>
        <p>
          Where personal information is transferred internationally,
          appropriate safeguards will be applied as required by
          applicable data protection laws.
        </p>
      </>
    ),
  },
  {
    title: "10. Your Privacy Rights",
    content: (
      <>
        <p>
          Depending on your location and applicable law, you may have
          the right to:
        </p>
        <ul>
          <li>Request access to your personal information.</li>
          <li>Request correction of inaccurate information.</li>
          <li>Request deletion of personal information where applicable.</li>
          <li>Withdraw consent where processing is based on consent.</li>
          <li>Object to or restrict certain processing activities.</li>
          <li>Raise a complaint with the relevant data protection authority.</li>
        </ul>
        <p>
          To exercise an applicable privacy right, contact us using the
          details provided below.
        </p>
      </>
    ),
  },
  {
    title: "11. Children's Privacy",
    content: (
      <>
        <p>
          This website is intended for a general professional audience
          and is not specifically directed at children.
        </p>
        <p>
          We do not knowingly collect personal information from children
          through this portfolio website. If you believe that a child has
          submitted personal information, please contact us so that
          appropriate action can be considered.
        </p>
      </>
    ),
  },
  {
    title: "12. Changes to This Privacy Policy",
    content: (
      <>
        <p>
          This Privacy Policy may be updated periodically to reflect
          changes in website functionality, business practices or
          applicable legal requirements.
        </p>
        <p>
          Any updated version will be published on this page with a
          revised Last Updated date.
        </p>
      </>
    ),
  },
  {
    title: "13. Contact Us",
    content: (
      <>
        <p>
          If you have questions, concerns or requests relating to this
          Privacy Policy or the handling of your personal information,
          please contact:
        </p>
        <div className="pp-contact">
          <h3>Privacy Enquiries</h3>
          <p>Dr. Nittin K.A.</p>
          <p>ONEX Group</p>
          <a href="mailto:info@nittin.co.in">
            info@nittin.co.in
          </a>
        </div>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="privacy-page">
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <section className="pp-hero">
        <div className="pp-container">
          <span className="pp-eyebrow">LEGAL INFORMATION</span>

          <h1>
            Privacy <span>Policy.</span>
          </h1>

          <p>
            Your privacy matters. Learn how we handle, protect and
            respect your personal information.
          </p>

          <div className="pp-date">
            Last Updated: December 30, 2026
          </div>
        </div>
      </section>

      <section className="pp-content">
        <div className="pp-container pp-layout">
          <aside className="pp-sidebar">
            <span className="pp-eyebrow">ON THIS PAGE</span>

            <nav aria-label="Privacy policy sections">
              {sections.map((section, index) => (
                <a
                  href={`#section-${index + 1}`}
                  key={section.title}
                >
                  {section.title.replace(/^\d+\.\s*/, "")}
                </a>
              ))}
            </nav>
          </aside>

          <article className="pp-article">
            <div className="pp-intro">
              <p>
                We believe that trust begins with transparency.
                This policy outlines our approach to privacy and
                responsible information handling.
              </p>
            </div>

            {sections.map((section, index) => (
              <section
                className="pp-section"
                id={`section-${index + 1}`}
                key={section.title}
              >
                <span className="pp-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="pp-section-body">
                  <h2>{section.title}</h2>
                  {section.content}
                </div>
              </section>
            ))}

            <div className="pp-footer-note">
              <span>ONEX GROUP</span>
              <p>
                Building global legacies through excellence,
                innovation and long-term vision.
              </p>
            </div>
          </article>
        </div>
      </section>
      </main>
      <Footer />
    </>
  );
}

const css = `
.privacy-page {
  background: #fff;
  color: #172b3e;
  min-height: 100vh;
  font-family: inherit;
  line-height: 1.75;
}

.privacy-page * {
  box-sizing: border-box;
}

.privacy-page p,
.privacy-page h1,
.privacy-page h2,
.privacy-page h3 {
  margin-top: 0;
}

.pp-container {
  width: min(1200px, calc(100% - 48px));
  margin: 0 auto;
}

.pp-hero {
  background: #172b3e;
  color: #fff;
  padding: 150px 0 100px;
}

.pp-eyebrow {
  display: inline-block;
  color: #c6a15c;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 3px;
  text-transform: uppercase;
}

.pp-hero h1 {
  font-size: clamp(48px, 7vw, 88px);
  line-height: 1.08;
  font-weight: 500;
  margin: 25px 0;
  letter-spacing: -2px;
}

.pp-hero h1 span {
  color: #c6a15c;
}

.pp-hero > div > p {
  color: #d5dce3;
  max-width: 580px;
  font-size: 17px;
}

.pp-date {
  margin-top: 35px;
  color: #c6a15c;
  font-size: 12px;
  letter-spacing: 1px;
}

.pp-content {
  padding: 85px 0 110px;
}

.pp-layout {
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
  gap: 75px;
  align-items: start;
}

.pp-sidebar {
  position: sticky;
  top: 110px;
}

.pp-sidebar nav {
  display: flex;
  flex-direction: column;
  margin-top: 25px;
  border-left: 1px solid #e4e0d7;
}

.pp-sidebar nav a {
  color: #586574;
  font-size: 13px;
  text-decoration: none;
  padding: 8px 15px;
  transition: color .2s, border-color .2s;
  border-left: 2px solid transparent;
  margin-left: -1px;
}

.pp-sidebar nav a:hover {
  color: #b8934a;
  border-left-color: #b8934a;
}

.pp-intro {
  padding: 28px 32px;
  background: #f7f5f0;
  border-left: 3px solid #b8934a;
  margin-bottom: 45px;
}

.pp-intro p {
  margin: 0;
  font-size: 16px;
  color: #34485a;
}

.pp-section {
  display: grid;
  grid-template-columns: 45px 1fr;
  gap: 20px;
  padding: 32px 0;
  border-bottom: 1px solid #eae7e0;
  scroll-margin-top: 110px;
}

.pp-number {
  color: #b8934a;
  font-size: 13px;
  font-weight: 700;
  padding-top: 5px;
  letter-spacing: 1px;
}

.pp-section h2 {
  font-size: 22px;
  line-height: 1.3;
  font-weight: 600;
  color: #172b3e;
  margin-bottom: 20px;
}

.pp-section p {
  color: #66717d;
  font-size: 14px;
  margin-bottom: 16px;
}

.pp-section ul {
  padding-left: 22px;
  margin: 15px 0 22px;
}

.pp-section li {
  color: #66717d;
  font-size: 14px;
  padding: 5px 0;
}

.pp-section li::marker {
  color: #b8934a;
}

.pp-section strong {
  color: #263d50;
}

.pp-contact {
  background: #f7f5f0;
  padding: 25px;
  border: 1px solid #e9e3d7;
  margin-top: 25px;
}

.pp-contact h3 {
  color: #172b3e;
  font-size: 17px;
  margin-bottom: 15px;
}

.pp-contact p {
  margin-bottom: 5px;
}

.pp-contact a {
  color: #a57d34;
  text-decoration: none;
  font-weight: 600;
}

.pp-footer-note {
  padding: 40px 0 0;
  margin-top: 30px;
}

.pp-footer-note span {
  color: #b8934a;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 4px;
}

.pp-footer-note p {
  color: #75808a;
  font-size: 13px;
  margin-top: 12px;
}

@media (max-width: 850px) {
  .pp-layout {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .pp-sidebar {
    position: static;
  }

  .pp-sidebar nav {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
  }

  .pp-hero {
    padding: 115px 0 75px;
  }
}

@media (max-width: 550px) {
  .pp-container {
    width: calc(100% - 36px);
  }

  .pp-content {
    padding: 55px 0 75px;
  }

  .pp-section {
    grid-template-columns: 30px 1fr;
    gap: 12px;
  }

  .pp-section h2 {
    font-size: 19px;
  }

  .pp-intro {
    padding: 22px;
  }

  .pp-sidebar nav {
    grid-template-columns: 1fr;
  }
}
`;

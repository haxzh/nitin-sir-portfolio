import { useEffect } from "react";
import Lenis from "lenis";
import Navbar from "./Navbar";
import Footer from "./components/Footer";
import BusinessDetail from "./components/BusinessDetail";
import businessAreas from "./businessAreas";
import LagecyPage from "./components/lagecy/page";
import RecognitionPage from "./components/Recognition/page";
import AdminPage from "./components/Admin/page";
import Hero from "./components/Homepage/page";

export default function App() {
  const currentPath = window.location.pathname;
  const isLagecyPage = currentPath === "/lagecy" || currentPath === "/discover";
  const isBlogPage = window.location.pathname === "/blog" || window.location.pathname.startsWith("/blog/");
  const isRecognitionPage = window.location.pathname === "/recognition" || window.location.pathname.startsWith("/recognition/");
  const isAdminPage = window.location.pathname === "/admin";
  const businessArea = businessAreas.find((area) => area.href === window.location.pathname);

  useEffect(() => {
    if (businessArea || isLagecyPage || isBlogPage || isRecognitionPage || isAdminPage) return undefined;

    const lenis = new Lenis({
      autoRaf: true,
      anchors: { offset: -82 },
    });

    return () => lenis.destroy();
  }, [businessArea, isLagecyPage, isBlogPage, isRecognitionPage, isAdminPage]);

  if (isAdminPage) return <AdminPage />;

  if (isLagecyPage) {
    if (currentPath === "/discover") {
      window.history.replaceState({}, "", "/lagecy");
    }
    return (
      <>
        <Navbar isLagecyPage />
        <LagecyPage />
      </>
    );
  }

  if (isBlogPage) {
    return (
      <>
        <Navbar isBlogPage />
        <RecognitionPage />
      </>
    );
  }

  if (isRecognitionPage) {
    return (
      <>
        <Navbar isRecognitionPage />
        <RecognitionPage />
      </>
    );
  }

  return (
    <>
      <Navbar />
      {businessArea ? (
        <BusinessDetail area={businessArea} />
      ) : (
        <>
          <div className="page-preview" id="home">
            <Hero />
            <section className="closing-story" aria-labelledby="closing-story-heading">
              <img
                className="closing-story-image"
                src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=2400&q=85"
                alt=""
                loading="lazy"
              />
              <div className="closing-story-content">
                <div className="closing-story-title">
                  <span>OUR STORY</span>
                  <h2 id="closing-story-heading">Built with purpose.<br /><em>Focused on tomorrow.</em></h2>
                </div>
                <div className="closing-story-copy">
                  <p>From our roots in Canada to our growing presence in India and the UAE, ONEX Group brings businesses together to create lasting value through excellence, innovation and long-term vision.</p>
                  <a href="/lagecy">Discover our vision <span aria-hidden="true">→</span></a>
                </div>
              </div>
            </section>
          </div>
          <Footer />
        </>
      )}
    </>
  );
}

import Footer from "../../src/components/Footer";
import LeadershipProfile from "../../src/components/Global-Presence/page";
import Navbar from "../../src/components/Navbar/page";

export default function LeadershipRoute() {
  return (
    <>
      <Navbar />
      <main className="leadership-page" id="home">
        <LeadershipProfile id="global-presences" />
      </main>
      <Footer />
    </>
  );
}

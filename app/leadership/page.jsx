import Footer from "../../src/components/Footer";
import LeadershipProfile from "../../src/components/LeadershipProfile/page";
import Navbar from "../../src/components/Navbar/page";

export default function LeadershipRoute() {
  return (
    <>
      <Navbar />
      <main className="leadership-page" id="home">
        <LeadershipProfile id="leadership" />
      </main>
      <Footer />
    </>
  );
}

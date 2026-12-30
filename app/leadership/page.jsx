import Footer from "../_components/Footer";
import LeadershipProfile from "../_components/LeadershipProfile/page";
import Navbar from "../_components/Navbar/page";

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

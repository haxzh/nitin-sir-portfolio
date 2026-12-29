import Footer from "../../src/components/Footer";
import LeadershipProfile from "../../src/components/Our-Brands/page";
import Navbar from "../../src/components/Navbar/page";

export default function LeadershipRoute() {
  return (
    <>
      <Navbar />
      <main className="leadership-page" id="home">
        <LeadershipProfile id="our-brands" />
      </main>
      <Footer />
    </>
  );
}

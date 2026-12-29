import Navbar from "../../src/components/Navbar/page";
import LagecyPage from "../../src/components/lagecy/page";

export default function LegacyRoute() {
  return (
    <>
      <Navbar isLagecyPage />
      <LagecyPage />
    </>
  );
}
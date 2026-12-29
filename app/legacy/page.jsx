import Navbar from "../../src/components/Navbar/page";
import LegacyPage from "../../src/components/lagecy/page";

export default function LegacyRoute() {
  return (
    <>
      <Navbar islegacyPage />
      <LegacyPage />
    </>
  );
}

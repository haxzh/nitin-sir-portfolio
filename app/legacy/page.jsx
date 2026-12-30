import Navbar from "../_components/Navbar/page";
import LegacyPage from "../_components/lagecy/page";

export default function LegacyRoute() {
  return (
    <>
      <Navbar islegacyPage />
      <LegacyPage />
    </>
  );
}

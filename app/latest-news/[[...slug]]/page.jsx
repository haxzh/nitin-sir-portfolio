import Navbar from "../../../src/components/Navbar/page";
import RecognitionPage from "../../../src/components/Recognition/page";

export default async function LatestNewsRoute({ params }) {
  const { slug = [] } = await params;
  return (
    <>
      <Navbar isBlogPage />
      <RecognitionPage basePath="/latest-news" detailSlug={slug.length ? slug.join("/") : null} />
    </>
  );
}

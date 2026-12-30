import Navbar from "../../_components/Navbar/page";
import RecognitionPage from "../../_components/Recognition/page";

export default async function RecognitionRoute({ params }) {
  const { slug = [] } = await params;
  return (
    <>
      <Navbar isRecognitionPage />
      <RecognitionPage basePath="/recognition" detailSlug={slug.length ? slug.join("/") : null} />
    </>
  );
}
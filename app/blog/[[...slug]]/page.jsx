import { redirect } from "next/navigation";

export default async function BlogRoute({ params }) {
  const { slug = [] } = await params;
  redirect(`/latest-news${slug.length ? `/${slug.join("/")}` : ""}`);
}
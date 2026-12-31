import { requireAdmin } from "../../../_lib/admin-auth";
import { getHomepageContent, saveHomepageContent } from "../../../_lib/blog-db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function isText(value, maxLength) {
  return typeof value === "string" && value.trim().length > 0 && value.length <= maxLength;
}

function isImageSource(value) {
  if (typeof value !== "string" || value.length > 2000 || /[\u0000-\u001f]/.test(value)) return false;
  if (value.startsWith("/") && !value.startsWith("//")) return true;
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

function validateHomepageContent(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return { error: "Homepage content must be an object." };
  }
  if (
    !value.chairman || typeof value.chairman !== "object" || Array.isArray(value.chairman)
    || !isImageSource(value.chairman.image)
    || !isText(value.chairman.alt, 240)
  ) {
    return { error: "Enter a valid HTTPS image URL or local path and description for the chairman portrait." };
  }
  if (!Array.isArray(value.slides) || value.slides.length < 1 || value.slides.length > 8) {
    return { error: "Keep between 1 and 8 homepage slides." };
  }
  for (const slide of value.slides) {
    if (
      !slide || typeof slide !== "object"
      || !isText(slide.eyebrow, 120)
      || !isText(slide.title, 160)
      || !isText(slide.titleAccent, 160)
      || !isText(slide.description, 1200)
      || !isImageSource(slide.image)
      || typeof slide.alt !== "string"
      || slide.alt.length > 240
    ) {
      return { error: "Each homepage slide needs valid text and an HTTPS image URL or local path." };
    }
  }

  if (!Array.isArray(value.linkedinPosts) || value.linkedinPosts.length > 30) {
    return { error: "You can add up to 30 LinkedIn posts." };
  }
  const activityIds = new Set();
  for (const post of value.linkedinPosts) {
    if (
      !post || typeof post !== "object"
      || typeof post.activityId !== "string"
      || !/^\d{10,30}$/.test(post.activityId)
      || !isText(post.title, 200)
      || activityIds.has(post.activityId)
    ) {
      return { error: "LinkedIn posts must have a unique valid post URL and title." };
    }
    activityIds.add(post.activityId);
  }

  const section = value.awardsSection;
  if (
    !section || typeof section !== "object"
    || !isText(section.eyebrow, 120)
    || !isText(section.heading, 180)
    || !isText(section.description, 1200)
  ) {
    return { error: "Enter valid heading and description text for the awards section." };
  }
  if (!Array.isArray(value.awards) || value.awards.length > 30) {
    return { error: "You can add up to 30 award cards." };
  }
  for (const award of value.awards) {
    if (
      !award || typeof award !== "object"
      || !isText(award.title, 180)
      || !isImageSource(award.image)
    ) {
      return { error: "Each award needs a title and an HTTPS image URL or local path." };
    }
  }

  return {
    content: {
      chairman: {
        image: value.chairman.image.trim(),
        alt: value.chairman.alt.trim(),
      },
      slides: value.slides.map((slide) => ({
        eyebrow: slide.eyebrow.trim(),
        title: slide.title.trim(),
        titleAccent: slide.titleAccent.trim(),
        description: slide.description.trim(),
        image: slide.image.trim(),
        alt: slide.alt.trim(),
      })),
      linkedinPosts: value.linkedinPosts.map((post) => ({
        activityId: post.activityId,
        title: post.title.trim(),
      })),
      awardsSection: {
        eyebrow: section.eyebrow.trim(),
        heading: section.heading.trim(),
        description: section.description.trim(),
      },
      awards: value.awards.map((award) => ({
        image: award.image.trim(),
        title: award.title.trim(),
      })),
    },
  };
}

export async function GET(request) {
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  try {
    return Response.json(await getHomepageContent());
  } catch (error) {
    console.error("Could not load homepage settings:", error);
    return Response.json({ error: "Could not load homepage settings." }, { status: 500 });
  }
}

export async function PUT(request) {
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  let value;
  try {
    value = await request.json();
  } catch {
    return Response.json({ error: "A valid JSON request body is required." }, { status: 400 });
  }

  const validated = validateHomepageContent(value);
  if (validated.error) {
    return Response.json({ error: validated.error }, { status: 400 });
  }

  try {
    await saveHomepageContent(validated.content);
    return Response.json(validated.content);
  } catch (error) {
    console.error("Could not save homepage settings:", error);
    return Response.json({ error: "Could not save homepage settings." }, { status: 500 });
  }
}

import award3 from "../_assets/Image/award3.png";
import award1 from "../_assets/Image/award1.png";
import award4 from "../_assets/Image/award4.png";
import award2 from "../_assets/Image/award2.jpeg";
import banner1 from "../_assets/Image/banner1.png";
import chairmanPortrait from "../_assets/Image/Confident Indian Professional at Desk.png";

export const defaultHomepageContent = {
  chairman: {
    image: chairmanPortrait.src,
    alt: "Dr. Nittin K.A. seated at his desk",
  },
  slides: [
    {
      eyebrow: "DESIGNING WHAT COMES NEXT",
      title: "Shaping spaces.",
      titleAccent: "Creating value.",
      description: "A long-term view of development, opportunity and the communities we shape together.",
      image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=2400&q=90",
      alt: "Contemporary architecture framed by greenery",
    },
    {
      eyebrow: "GROWTH WITH PURPOSE",
      title: "Creating opportunity",
      titleAccent: "Across generations.",
      description: "Building stronger connections between business, learning and a more inclusive future.",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2400&q=90",
      alt: "Warm contemporary interior with a view outdoors",
    },
  ],
  linkedinPosts: [
    { activityId: "7521827953622609921", title: "Dr. Nittin K.A. LinkedIn post about consistency and leadership" },
    { activityId: "7521188535580725248", title: "Dr. Nittin K.A. LinkedIn post about networking in Dubai" },
    { activityId: "7519375467330678784", title: "Dr. Nittin K.A. LinkedIn post about Dubai founders and taxation" },
    { activityId: "7518289865415925760", title: "Dr. Nittin K.A. LinkedIn post about the Dubai 2040 urban plan" },
    { activityId: "7516846709021470721", title: "Dr. Nittin K.A. LinkedIn post about business growth in Dubai" },
  ],
  awardsSection: {
    eyebrow: "Recognition",
    heading: "AWARDS & RECOGNITION",
    description: "A few moments of recognition from the journey. Award images and details can be updated later.",
  },
  awards: [award3, award1, award4, award2, banner1].map((image, index) => ({
    image: image.src,
    title: `AWARD NAME 0${index + 1}`,
  })),
};

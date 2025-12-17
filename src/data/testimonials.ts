// import avatar1 from "@/../public/avatars/man.png";
import avatar2 from "@/../public/avatars/man-2.png";
import avatar3 from "@/../public/avatars/man-3.png";
import avatar4 from "@/../public/avatars/man-4.png";
import avatar5 from "@/../public/avatars/man-5.png";
import avatar6 from "@/../public/avatars/man-6.png";
import avatar7 from "@/../public/avatars/man-7.png";
// import avatar8 from "@/../public/avatars/man-8.png";
import { StaticImageData } from "next/image";

export type Testimonial = {
  id: string;
  name: string;
  avatar: StaticImageData;
  content: string;
  rating: number; // 1-5
  accentColor?: string; // Optional accent color for card styling
  country?: string;
};

// Color schemes for testimonials
export const TESTIMONIAL_COLORS = [
  "#7ccfff", // React blue
  "#4fd1c5", // Tailwind teal
  "#8a63d2", // Purple
  "#9aaaca", // Gray-blue
  "#f06529", // Orange
  "#25D366", // Green
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Abdulmohsen",
    content:
      "مبدع التعامل معه مريح جداً, سلم العمل افضل مما كنت اريد اوصي به بشدة.",
    rating: 5,
    avatar: avatar7,
    accentColor: "#7ccfff",
    country: "Saudi Arabia",
  },
  {
    id: "2",
    name: "Mostafa Mamdoh",
    avatar: avatar2,
    content:
      "تجربة ممتازة، تنفيذ احترافي لصفحة الهبوط مع استجابة سريعة للتعديلات. التصميم جميل وسريع التحميل، والتواصل كان واضح والتسليم في الموعد.",
    rating: 5,
    accentColor: "#4fd1c5",
    country: "Egypt",
  },
  {
    id: "3",
    name: "Mohamed Alburak",
    avatar: avatar3,
    content:
      "قمة في الاخلاق بتعامل وتفهم وسريع واضافة خدامات كثيره ونصائح لم اعلم عنها ودليل على كرمة وشطارته شكرا هادي وسوف نتعامل كثيرا في المستقبل",
    rating: 5,
    accentColor: "#8a63d2",
    country: "Kuwait",
  },
  {
    id: "4",
    name: "Zaid Abuhak",
    avatar: avatar4,
    content: "الشخص محترف وفاهم شغله صح الله يعطيه الصحة والعافية",
    rating: 5,
    accentColor: "#9aaaca",
    country: "Jordan",
  },
  {
    id: "5",
    name: "Saeed A.",
    avatar: avatar5,
    content:
      "شكرا ياهادي ، عملك ممتاز ، ومتعاون ، وسرعة فالإنجاز ، اتمنى لك التوفيق والنجاح دائما ان شاء الله",
    rating: 5,
    accentColor: "#f06529",
    country: "Oman",
  },
  {
    id: "6",
    name: "Youssef E.",
    avatar: avatar6,
    content: "شغل ممتاز وسريع ويراعي وماعنده مشكله يعدل ممتاز جدا",
    rating: 5,
    accentColor: "#25D366",
    country: "Saudi Arabia",
  },
];

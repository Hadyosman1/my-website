import GithubIcon from "@/assets/icons/GithubIcon";
import WhatsAppIcon from "@/assets/icons/WhatsAppIcon";
import { InboxIcon, LinkedinIcon, LucideIcon, PhoneIcon } from "lucide-react";
import { JSX, SVGProps } from "react";

export type ContactItem = {
  id: string;
  icon: ((props: SVGProps<SVGSVGElement>) => JSX.Element) | LucideIcon;
  label: string;
  href: string;
  color: string;
};

export const CONTACT_ITEMS: ContactItem[] = [
  {
    id: "whatsapp",
    icon: WhatsAppIcon,
    label: "WhatsApp",
    href: "https://wa.me/201157793069",
    color: "#25D366", // WhatsApp green
  },
  {
    id: "email",
    icon: InboxIcon,
    label: "Email",
    href: "mailto:hady.osman.dev@gmail.com",
    color: "#EA4335", // Gmail red
  },
  {
    id: "phone",
    icon: PhoneIcon,
    label: "Phone",
    href: "tel:+201157793069",
    color: "#34B7F1", // Phone blue
  },
  {
    id: "linkedin",
    icon: LinkedinIcon,
    label: "LinkedIn",
    href: "https://linkedin.com/in/hady-osman",
    color: "#0A66C2", // LinkedIn blue
  },
  {
    id: "github",
    icon: GithubIcon,
    label: "GitHub",
    href: "https://github.com/Hadyosman1",
    color: "#808080", // GitHub's dark gray
  },
];

import {
  BookIcon,
  LayoutDashboardIcon,
  PhoneIcon,
  RibbonIcon,
  Users2Icon,
} from "lucide-react";

export const navItems = {
  about: {
    icon: <BookIcon className="stroke-3" size={18} />,
    label: "About",
    href: "/#about",
  },
  skills: {
    icon: <RibbonIcon className="stroke-3" size={18} />,
    label: "Skills",
    href: "/#skills",
  },
  projects: {
    icon: <LayoutDashboardIcon className="stroke-3" size={18} />,
    label: "Projects",
    href: "/#projects",
  },
  testimonials: {
    icon: <Users2Icon className="stroke-3" size={18} />,
    label: "Testimonials",
    href: "/#testimonials",
  },
  contact: {
    icon: <PhoneIcon className="stroke-3" size={18} />,
    label: "Contact",
    href: "/#contact",
  },
};

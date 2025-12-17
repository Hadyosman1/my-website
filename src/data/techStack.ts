import BootstrapIcon from "@/assets/icons/BootstrapIcon";
import CssIcon from "@/assets/icons/CssIcon";
import HtmlIcon from "@/assets/icons/HtmlIcon";
import JsIcon from "@/assets/icons/JsIcon";
import NextJsIcon from "@/assets/icons/NextJsIcon";
import ReactIcon from "@/assets/icons/ReactIcon";
import ReactRouterIcon from "@/assets/icons/ReactRouterIcon";
import ReduxIcon from "@/assets/icons/ReduxIcon";
import ShadcnIcon from "@/assets/icons/ShadcnIcon";
import TailwindCssIcon from "@/assets/icons/Tailwindcss";
import TanstackQueryIcon from "@/assets/icons/TanstackQueryIcon";
import TypeScriptIcon from "@/assets/icons/TypeScriptIcon";
import ZodIcon from "@/assets/icons/ZodIcon";
import ZustandIcon from "@/assets/icons/ZustandIcon";
import { JSX, SVGProps } from "react";

/* 
  { name: "Git", icon: GitIcon, color: "#f05033" },
  { name: "Github", icon: GithubIcon, color: "#7a7d7b" },
  { name: "React Hook Form", icon: ReactHookFormIcon, color: "#EC5990" },
  { name: "Vite", icon: ViteIcon, color: "#bd34fe" }, 
  { name: "Node.js", icon: NodejsIcon, color: "#3f8b3d" }, */

interface TechStackItem {
  name: string;
  icon: (props: SVGProps<SVGSVGElement>) => JSX.Element;
  color: string;
}

const TECH_STACK: TechStackItem[] = [
  {
    name: "HTML",
    icon: HtmlIcon,
    color: "#f06529",
  },
  {
    name: "CSS",
    icon: CssIcon,
    color: "#2965f1",
  },
  {
    name: "JavaScript",
    icon: JsIcon,
    color: "#f3dc1f",
  },
  {
    name: "TypeScript",
    icon: TypeScriptIcon,
    color: "#4c9ed7",
  },
  {
    name: "React",
    icon: ReactIcon,
    color: "#7ccfff",
  },
  {
    name: "Next.js",
    icon: NextJsIcon,
    color: "#9aaaca",
  },
  {
    name: "TailwindCSS",
    icon: TailwindCssIcon,
    color: "#4fd1c5",
  },
  {
    name: "Shadcn",
    icon: ShadcnIcon,
    color: "#9aaaca",
  },
  {
    name: "Bootstrap",
    icon: BootstrapIcon,
    color: "#7952b3",
  },
  {
    name: "React Router",
    icon: ReactRouterIcon,
    color: "#f44250",
  },
  {
    name: "React Query",
    icon: TanstackQueryIcon,
    color: "#00435b",
  },
  {
    name: "Zustand",
    icon: ZustandIcon,
    color: "#c27c67",
  },
  {
    name: "Redux",
    icon: ReduxIcon,
    color: "#8a63d2",
  },
  {
    name: "Zod",
    icon: ZodIcon,
    color: "#274d82",
  },
] as const;

export default TECH_STACK;

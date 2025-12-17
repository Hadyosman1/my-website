export type Project = {
  id: string;
  slug: string; // URL-friendly identifier
  title: string;
  description: string;
  longDescription?: string; // Will support rich text editor in the future
  mainImage?: string; // Main image URL for project card
  subImages?: string[]; // Array of additional images for details page
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  category: "web" | "mobile" | "fullstack" | "other";
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  accentColor?: string; // Optional accent color for card styling
};

// Color schemes for different categories
export const CATEGORY_COLORS: Record<Project["category"], string> = {
  web: "#4fd1c5", // Tailwind teal
  mobile: "#8a63d2", // Purple
  fullstack: "#7ccfff", // React blue
  other: "#9aaaca", // Gray-blue
};

export const PROJECTS: Project[] = [
  {
    id: "1",
    slug: "e-commerce-platform",
    title: "E-Commerce Platform",
    description:
      "A modern e-commerce platform with shopping cart, payment integration, and admin dashboard.",
    longDescription:
      "Built with Next.js and TypeScript, this e-commerce platform features a complete shopping experience with user authentication, product catalog, shopping cart, and secure payment processing. The admin dashboard allows for easy product management and order tracking.",
    mainImage:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
    subImages: [
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1556740758-90de374c12ad?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1556742111-a301076d9d18?w=1200&h=800&fit=crop",
    ],
    technologies: ["Next.js", "TypeScript", "React", "TailwindCSS", "Zustand"],
    githubUrl: "https://github.com/example/ecommerce",
    liveUrl: "https://ecommerce-demo.vercel.app",
    featured: true,
    category: "fullstack",
    accentColor: "#7ccfff",
    createdAt: "2024-01-15T00:00:00Z",
    updatedAt: "2024-03-20T00:00:00Z",
  },
  {
    id: "2",
    slug: "task-management-app",
    title: "Task Management App",
    description:
      "A collaborative task management application with real-time updates and team collaboration features.",
    longDescription:
      "This task management app helps teams stay organized with features like drag-and-drop task organization, real-time collaboration, file attachments, and deadline tracking. Built with React and Redux for state management.",
    mainImage:
      "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop",
    subImages: [
      "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=800&fit=crop",
    ],
    technologies: ["React", "Redux", "TypeScript", "React Query", "Shadcn"],
    githubUrl: "https://github.com/example/taskmanager",
    liveUrl: "https://taskmanager-demo.vercel.app",
    featured: true,
    category: "web",
    accentColor: "#4fd1c5",
    createdAt: "2024-02-10T00:00:00Z",
    updatedAt: "2024-04-05T00:00:00Z",
  },
  {
    id: "3",
    slug: "weather-dashboard",
    title: "Weather Dashboard",
    description:
      "A beautiful weather dashboard with location-based forecasts and interactive maps.",
    longDescription:
      "A responsive weather application that provides detailed forecasts, interactive weather maps, and location-based recommendations. Features include 7-day forecasts, hourly updates, and weather alerts.",
    mainImage:
      "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800&h=600&fit=crop",
    subImages: [
      "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1527482797697-8795b05a13fe?w=1200&h=800&fit=crop",
    ],
    technologies: ["React", "TypeScript", "TailwindCSS", "React Router"],
    githubUrl: "https://github.com/example/weather",
    liveUrl: "https://weather-demo.vercel.app",
    featured: false,
    category: "web",
    accentColor: "#34B7F1",
    createdAt: "2023-12-05T00:00:00Z",
    updatedAt: "2024-01-10T00:00:00Z",
  },
  {
    id: "4",
    slug: "portfolio-website",
    title: "Portfolio Website",
    description:
      "A modern portfolio website showcasing projects, skills, and contact information.",
    longDescription:
      "A responsive portfolio website built with Next.js featuring smooth animations, dark mode support, and a clean design. Includes sections for projects, skills, testimonials, and contact information.",
    mainImage:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop",
    subImages: [
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop",
    ],
    technologies: ["Next.js", "React", "TypeScript", "TailwindCSS", "Zod"],
    githubUrl: "https://github.com/example/portfolio",
    liveUrl: "https://portfolio-demo.vercel.app",
    featured: false,
    category: "web",
    accentColor: "#8a63d2",
    createdAt: "2023-11-20T00:00:00Z",
    updatedAt: "2024-02-15T00:00:00Z",
  },
  {
    id: "5",
    slug: "social-media-analytics",
    title: "Social Media Analytics",
    description:
      "An analytics dashboard for tracking social media performance and engagement metrics.",
    longDescription:
      "A comprehensive analytics platform that aggregates data from multiple social media platforms. Features include real-time metrics, customizable dashboards, export functionality, and detailed reporting.",
    mainImage:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    subImages: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "React Query",
      "TailwindCSS",
      "Zustand",
    ],
    githubUrl: "https://github.com/example/analytics",
    liveUrl: "https://analytics-demo.vercel.app",
    featured: true,
    category: "fullstack",
    accentColor: "#9aaaca",
    createdAt: "2024-03-01T00:00:00Z",
    updatedAt: "2024-05-10T00:00:00Z",
  },
  {
    id: "6",
    slug: "recipe-finder-app",
    title: "Recipe Finder App",
    description:
      "A recipe discovery app with search, filtering, and meal planning features.",
    longDescription:
      "Discover and save your favorite recipes with this intuitive app. Features include advanced search, dietary filters, meal planning, shopping list generation, and recipe sharing capabilities.",
    mainImage:
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&h=600&fit=crop",
    subImages: [
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&h=800&fit=crop",
    ],
    technologies: ["React", "TypeScript", "React Router", "Bootstrap", "Zod"],
    githubUrl: "https://github.com/example/recipes",
    liveUrl: "https://recipes-demo.vercel.app",
    featured: false,
    category: "web",
    accentColor: "#f06529",
    createdAt: "2023-10-15T00:00:00Z",
    updatedAt: "2023-12-20T00:00:00Z",
  },
];

// Helper function to get project by slug
export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

// Helper function to get all project slugs for static generation
export function getAllProjectSlugs(): string[] {
  return PROJECTS.map((project) => project.slug);
}

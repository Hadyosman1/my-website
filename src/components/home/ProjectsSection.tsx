"use client";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PROJECTS, CATEGORY_COLORS } from "@/data/projects";
import { navItems } from "../header/data";
import Section from "../section/Section";
import SectionHeading from "../section/SectionHeading";
import { ExternalLinkIcon, ArrowRightIcon } from "lucide-react";
import GithubIcon from "@/assets/icons/GithubIcon";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";

const ProjectsSection = () => {
  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const otherProjects = PROJECTS.filter((p) => !p.featured);

  return (
    <Section id="projects">
      <div className="container">
        <SectionHeading
          title={navItems.projects.label}
          icon={navItems.projects.icon}
        />

        <div className="space-y-12 pt-14">
          {/* Featured Projects */}
          {featuredProjects.length > 0 && (
            <div>
              <h3 className="text-muted-foreground mb-6 text-lg font-semibold">
                Featured Projects
              </h3>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {featuredProjects.map((project, index) => (
                  <ProjectCard key={project.id} project={project} index={index} />
                ))}
              </div>
            </div>
          )}

          {/* Other Projects */}
          {otherProjects.length > 0 && (
            <div>
              <h3 className="text-muted-foreground mb-6 text-lg font-semibold">
                Other Projects
              </h3>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {otherProjects.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={index + featuredProjects.length}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
};

interface ProjectCardProps {
  project: typeof PROJECTS[0];
  index: number;
}

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const accentColor = project.accentColor || CATEGORY_COLORS[project.category];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      <Card
        variant="glowing"
        className="group relative isolate flex h-full flex-col overflow-hidden transition-transform hover:scale-[1.02]"
        style={{
          outlineColor: accentColor,
          filter: `drop-shadow(0px 0px 15px color-mix(in oklab, ${accentColor} 40%, transparent))`,
          background: `linear-gradient(to bottom right, color-mix(in oklab, ${accentColor} 20%, transparent) 0%, var(--card) 50%, var(--card))`,
        }}
      >
        <Link
          href={`/projects/${project.slug}`}
          className="absolute inset-0 z-0"
          aria-label={`View details for ${project.title}`}
        />
        {/* Gradient overlay */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-30"
          style={{
            background: `radial-gradient(
              150% 150% at top right,
              color-mix(in oklab, ${accentColor} 50%, transparent),
              transparent
            )`,
          }}
        />
        
        {/* Main Image */}
        {project.mainImage && (
          <div className="relative h-48 w-full overflow-hidden">
            <Image
              src={project.mainImage}
              alt={project.title}
              fill
              className="object-cover"
            />
          </div>
        )}
        
        <CardHeader className="relative z-10">
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="text-xl group-hover:text-primary transition-colors">
              {project.title}
            </CardTitle>
            <Badge
              variant="secondary"
              style={{
                backgroundColor: `color-mix(in oklab, ${accentColor} 25%, var(--secondary))`,
                color: accentColor,
                borderColor: accentColor,
              }}
              className="shrink-0 border"
            >
              {project.category}
            </Badge>
          </div>
          <CardDescription className="text-base">
            {project.description}
          </CardDescription>
        </CardHeader>
        <CardContent className="relative z-10 flex-1">
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <Badge
                key={tech}
                variant="secondary"
                size="sm"
                className="text-xs"
                style={{
                  backgroundColor: `color-mix(in oklab, ${accentColor} 15%, var(--secondary))`,
                  borderColor: `color-mix(in oklab, ${accentColor} 30%, transparent)`,
                }}
              >
                {tech}
              </Badge>
            ))}
          </div>
        </CardContent>
        <CardFooter className="relative z-10 flex flex-col gap-2">
          <div onClick={(e) => e.stopPropagation()}>
            <Button
              variant="secondary"
              size="sm"
              asChild
              className="w-full"
              style={{
                borderColor: accentColor,
                background: `linear-gradient(to top right, color-mix(in oklab, ${accentColor} 20%, transparent), var(--secondary))`,
              }}
            >
              <Link href={`/projects/${project.slug}`}>
                View Details
                <ArrowRightIcon className="ml-2 size-4" />
              </Link>
            </Button>
          </div>
          <div className="flex gap-2 w-full">
            {project.githubUrl && (
              <Button
                variant="secondary"
                size="sm"
                asChild
                className="flex-1"
                style={{
                  borderColor: accentColor,
                  background: `linear-gradient(to top right, color-mix(in oklab, ${accentColor} 20%, transparent), var(--secondary))`,
                }}
              >
                <Link
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                >
                  <GithubIcon className="mr-2 size-4" />
                  Code
                </Link>
              </Button>
            )}
            {project.liveUrl && (
              <Button
                variant="secondary"
                size="sm"
                asChild
                className="flex-1"
                style={{
                  borderColor: accentColor,
                  background: `linear-gradient(to top right, color-mix(in oklab, ${accentColor} 20%, transparent), var(--secondary))`,
                }}
              >
                <Link
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                >
                  <ExternalLinkIcon className="mr-2 size-4" />
                  Live
                </Link>
              </Button>
            )}
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default ProjectsSection;

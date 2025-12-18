"use client";

import GithubIcon from "@/assets/icons/GithubIcon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CATEGORY_COLORS, PROJECTS } from "@/data/projects";
import { ArrowRightIcon, ExternalLinkIcon } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { navItems } from "../header/data";
import Section from "../section/Section";
import SectionHeading from "../section/SectionHeading";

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
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={index}
                  />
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
  project: (typeof PROJECTS)[0];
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
        className="group relative isolate flex h-full flex-col overflow-hidden border-0 pt-0 transition-transform hover:scale-[1.02]"
        style={{
          outlineColor: accentColor,
          filter: `drop-shadow(0px 0px 10px color-mix(in oklab, ${accentColor} 20%, transparent))`,
          background: `linear-gradient(to bottom right, color-mix(in oklab, ${accentColor} 20%, transparent) 0%, var(--card) 40%, var(--card))`,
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
              color-mix(in oklab, ${accentColor} 20%, transparent),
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

        <CardHeader className="relative z-10 px-4">
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="group-hover:text-primary text-xl transition-colors">
              {project.title}
            </CardTitle>
            <Badge size={"sm"} className="shrink-0 border">
              {project.category}
            </Badge>
          </div>
          <CardDescription className="text-base">
            {project.description}
          </CardDescription>
        </CardHeader>
        <CardContent className="relative z-10 flex-1 px-4">
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <Badge
                key={tech}
                size="sm"
                variant={"outlineStrong"}
                className="text-xs"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </CardContent>
        <CardFooter className="relative z-10 flex flex-col gap-1 px-4">
          <div className="flex w-full gap-2">
            <Button asChild className="grow">
              <Link href={`/projects/${project.slug}`}>
                View Details
                <ArrowRightIcon className="size-4" />
              </Link>
            </Button>

            {project.githubUrl && (
              <Button variant="outline" size="icon" asChild>
                <Link
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GithubIcon />
                  <span className="sr-only">Github</span>
                </Link>
              </Button>
            )}
            {project.liveUrl && (
              <Button variant="outline" size="icon" asChild>
                <Link
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLinkIcon />
                  <span className="sr-only">Live</span>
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

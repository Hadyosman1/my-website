"use client";

import GithubIconComponent from "@/assets/icons/GithubIcon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Project } from "@/data/projects";
import { ArrowLeftIcon, ExternalLinkIcon } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";

interface Props {
  project: Project;
}

const ProjectDetails = ({ project }: Props) => {
  const accentColor = project.accentColor || "#7ccfff";

  return (
    <div className="min-h-screen">
      {/* Back Button */}
      <div className="container pt-8 pb-4">
        <Button variant="ghost" asChild>
          <Link href="/#projects">
            <ArrowLeftIcon className="mr-2 size-4" />
            Back to Projects
          </Link>
        </Button>
      </div>

      {/* Main Content */}
      <div className="container pb-16">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2">
                {project.title}
              </h1>
              <div className="flex flex-wrap items-center gap-3">
                <Badge
                  variant="secondary"
                  style={{
                    backgroundColor: `color-mix(in oklab, ${accentColor} 25%, var(--secondary))`,
                    color: accentColor,
                    borderColor: accentColor,
                  }}
                  className="border"
                >
                  {project.category}
                </Badge>
                <span className="text-muted-foreground text-sm">
                  {new Date(project.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                  })}
                </span>
              </div>
            </div>
            <div className="flex gap-2">
              {project.githubUrl && (
                <Button variant="secondary" size="lg" asChild>
                  <Link
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GithubIconComponent className="mr-2 size-5" />
                    Code
                  </Link>
                </Button>
              )}
              {project.liveUrl && (
                <Button variant="secondary" size="lg" asChild>
                  <Link
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLinkIcon className="mr-2 size-5" />
                    Live Demo
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Main Image */}
        {project.mainImage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative mb-8 aspect-video w-full overflow-hidden rounded-xl"
          >
            <Image
              src={project.mainImage}
              alt={project.title}
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        )}

        {/* Description and Technologies */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h2 className="text-2xl font-bold mb-4">About This Project</h2>
              <div className="prose prose-invert max-w-none">
                {project.longDescription ? (
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    {project.longDescription}
                  </p>
                ) : (
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    {project.description}
                  </p>
                )}
              </div>
            </motion.div>

            {/* Sub Images Gallery */}
            {project.subImages && project.subImages.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mt-12"
              >
                <h2 className="text-2xl font-bold mb-6">Project Gallery</h2>
                <div className="grid gap-4 md:grid-cols-2">
                  {project.subImages.map((image, index) => (
                    <div
                      key={index}
                      className="relative aspect-video w-full overflow-hidden rounded-lg"
                    >
                      <Image
                        src={image}
                        alt={`${project.title} - Image ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card variant="glowing" className="sticky top-8">
                <CardContent className="pt-6">
                  <h3 className="text-lg font-semibold mb-4">Technologies</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        style={{
                          backgroundColor: `color-mix(in oklab, ${accentColor} 15%, var(--secondary))`,
                          borderColor: `color-mix(in oklab, ${accentColor} 30%, transparent)`,
                        }}
                        className="border"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="mt-6 pt-6 border-t">
                    <h3 className="text-lg font-semibold mb-4">Project Info</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Category:</span>
                        <span className="font-medium capitalize">
                          {project.category}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Created:</span>
                        <span className="font-medium">
                          {new Date(project.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Updated:</span>
                        <span className="font-medium">
                          {new Date(project.updatedAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;



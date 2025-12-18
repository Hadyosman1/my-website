"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { TESTIMONIALS, TESTIMONIAL_COLORS } from "@/data/testimonials";
import { MapPin, ShieldCheckIcon, StarIcon } from "lucide-react";
import Image from "next/image";
import { navItems } from "../header/data";
import Section from "../section/Section";
import SectionHeading from "../section/SectionHeading";

const TestimonialsSection = () => {
  return (
    <Section id="testimonials">
      <div className="container">
        <SectionHeading
          title={navItems.testimonials.label}
          icon={navItems.testimonials.icon}
        />

        <div className="pt-8">
          <div className="relative">
            <Carousel
              opts={{
                align: "start",
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-2 overflow-visible py-8 md:-ml-4 md:px-14">
                {TESTIMONIALS.map((testimonial, index) => (
                  <CarouselItem
                    key={testimonial.id}
                    className="basis-full px-3 md:basis-1/2 lg:basis-1/3"
                  >
                    <div className="h-full *:select-none">
                      <TestimonialCard
                        testimonial={testimonial}
                        index={index}
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>

              {/* Left gradient overlay */}
              <div className="from-background lg:via-background/80 via-background/30 pointer-events-none absolute top-0 left-0 z-10 h-full w-7 bg-linear-to-r to-transparent lg:w-14" />

              {/* Right gradient overlay */}
              <div className="from-background lg:via-background/80 via-background/30 pointer-events-none absolute top-0 right-0 z-10 h-full w-7 bg-linear-to-l to-transparent lg:w-14" />

              <CarouselPrevious className="left-0 z-20" />
              <CarouselNext className="right-0 z-20" />
            </Carousel>
          </div>
        </div>
      </div>
    </Section>
  );
};

interface TestimonialCardProps {
  testimonial: (typeof TESTIMONIALS)[0];
  index: number;
}

const TestimonialCard = ({ testimonial, index }: TestimonialCardProps) => {
  const accentColor =
    testimonial.accentColor ||
    TESTIMONIAL_COLORS[index % TESTIMONIAL_COLORS.length];

  return (
    <Card
      variant="glowing"
      className="relative isolate flex h-full flex-col border-0"
      style={{
        outlineColor: accentColor,
        filter: `drop-shadow(0px 0px 15px color-mix(in oklab, ${accentColor} 25%, transparent))`,
        background: `linear-gradient(to bottom right, color-mix(in oklab, ${accentColor} 10%, transparent) 0%, var(--card) 15%, var(--card))`,
      }}
    >
      {/* Gradient overlay - top-left */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 rounded-xl opacity-30"
        style={{
          background: `radial-gradient(
            150% 150% at top left,
            color-mix(in oklab, ${accentColor} 50%, transparent),
            transparent
          )`,
        }}
      />

      {testimonial.country && (
        <div
          className="absolute top-2 right-2 inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-semibold"
          style={{
            background: `color-mix(in oklab, ${accentColor} 20%, transparent)`,
            border: `2px ${accentColor} solid`,
            color: accentColor,
          }}
        >
          <MapPin className="size-4 stroke-3" />
          {testimonial.country}
        </div>
      )}
      <CardHeader className="pt-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-1 items-center gap-2">
            <div className="size-[64px] shrink-0 overflow-hidden rounded-full shadow-lg">
              <Image
                src={testimonial.avatar}
                alt={testimonial.name}
                width={64}
                height={64}
              />
            </div>
            <div className="flex grow flex-col gap-1">
              <h4 className="text-card-foreground line-clamp-1 text-base font-semibold md:text-lg">
                {testimonial.name}
              </h4>
              <div className="flex items-start gap-0.25">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon
                    key={i}
                    className={`size-4 ${
                      i < testimonial.rating
                        ? "fill-primary text-primary"
                        : "text-muted"
                    }`}
                    style={
                      i < testimonial.rating
                        ? {
                            fill: accentColor,
                            color: accentColor,
                          }
                        : undefined
                    }
                  />
                ))}

                <div className="ms-auto flex items-center gap-0.5 rounded-full border-2 border-current bg-green-500/20 px-1 py-0.5 text-xs font-semibold text-green-600">
                  <ShieldCheckIcon className="size-4 stroke-3" />
                  <small>Verified</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <p
          dir="auto"
          className="text-muted-foreground font-cairo leading-relaxed font-medium"
        >
          &ldquo;{testimonial.content}&rdquo;
        </p>
      </CardContent>
    </Card>
  );
};

export default TestimonialsSection;

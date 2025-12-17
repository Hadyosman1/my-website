import locationPic from "@/../public/location.webp";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CONTACT_ITEMS } from "@/data/contact";
import TECH_STACK from "@/data/techStack";
import { Code2Icon, MailIcon, MessageCircleCodeIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { navItems } from "../header/data";
import Section from "../section/Section";
import SectionHeading from "../section/SectionHeading";
import { Button } from "../ui/button";

const AboutSection = () => {
  return (
    <Section id="about">
      <div className="about-section container">
        <Card className="justify-center border-transparent bg-transparent shadow-none">
          <CardContent className="flex flex-col gap-4">
            <SectionHeading
              title={navItems.about.label}
              icon={navItems.about.icon}
            />

            <p className="text-muted-foreground text-lg font-semibold md:text-2xl">
              {"Let's know more about me."}
            </p>
          </CardContent>
        </Card>

        <Card variant="glowing" className="gap-2 lg:row-start-2 lg:row-end-4">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageCircleCodeIcon className="text-primary drop-shadow-primary drop-shadow-sm" />
              <h3 className="font-bold">Summary</h3>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div>
              <p className="text-muted-foreground mb-3 leading-relaxed">
                {"I'm a "}
                <span className="text-foreground font-semibold">
                  Front-End Developer
                </span>{" "}
                who builds fast, modern, and conversion-focused web experiences
                using{" "}
                <span className="font-semibold">
                  Next.js, React, and Tailwind CSS
                </span>
                . I turn designs into clean, scalable interfaces that feel
                smooth, look polished, and actually perform.
              </p>

              <h2 className="text-card-foreground mb-3 text-xl font-semibold">
                🔧 What I’m great at
              </h2>

              <ul className="dark:text-muted-foreground list-inside list-disc space-y-2">
                <li>Responsive, accessible, high-performance layouts</li>
                <li>Reusable components & clean, scalable architecture</li>
                <li>API integrations & data-driven features</li>
                <li>Pixel-perfect UI implementation from Figma</li>
                <li>Modern animations & smooth interactions</li>
              </ul>

              <h2 className="text-card-foreground mt-3 mb-3 text-xl font-semibold">
                🚀 Why clients work with me
              </h2>

              <ul className="dark:text-muted-foreground list-inside list-disc space-y-2">
                <li>Strong attention to detail</li>
                <li>Clear communication</li>
                <li>Reliable delivery</li>
                <li>{`A product-first mindset, not just “coding pages”`}</li>
              </ul>

              <p className="text-foreground mt-3 font-medium">
                If you want a front-end developer who makes your website feel
                professional, fast, and user-friendly — I’m your guy.
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-4 self-start lg:col-start-2 lg:col-end-4 lg:row-span-full">
          <Card
            variant="glowing"
            className="relative isolate gap-2 overflow-hidden"
          >
            <div
              className="absolute inset-0 -z-1"
              style={{
                background: `radial-gradient(
              9rem 9rem at top right,
              color-mix(in oklch, var(--primary) 25%, transparent),
              color-mix(in oklch, var(--primary) 15%, transparent),
              transparent
            )`,
              }}
            />
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code2Icon className="text-primary drop-shadow-primary drop-shadow-md" />
                <h3 className="font-bold">My Tech Stack</h3>
              </CardTitle>
            </CardHeader>
            <CardContent className="py-3">
              <div className="flex flex-wrap items-center gap-2.5">
                {TECH_STACK.map((item) => (
                  <Badge
                    style={{
                      outlineColor: item.color,
                      filter: `drop-shadow(0px 0px 10px color-mix(in oklab, ${item.color} 30%, transparent 30%))`,
                      background: `linear-gradient(to top right, color-mix(in oklab, ${item.color} 15%, transparent 15%),var(--secondary))`,
                    }}
                    size={"lg"}
                    key={item.name}
                    variant="secondary"
                    className="outline-1 max-sm:gap-0.75"
                  >
                    <item.icon className="size-5!" />
                    <strong className="font-semibold max-sm:text-xs">
                      {item.name}
                    </strong>
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <LocationCard />

          <Card variant="glowing" className="gap-5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MailIcon className="text-primary drop-shadow-primary drop-shadow-md" />
                <h3 className="font-bold">Get in touch</h3>
              </CardTitle>
              <CardDescription className="font-semibold">
                {`Don't hesitate to contact me for any questions or inquiries.`}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap items-center gap-2">
                {CONTACT_ITEMS.map((item) => (
                  <Button
                    key={item.id}
                    variant={"secondary"}
                    size={"lg"}
                    asChild
                    style={{
                      borderColor: item.color,
                      outlineColor: item.color,
                      background: `linear-gradient(to top right, color-mix(in oklab, ${item.color} 30%, transparent 30%), var(--card))`,
                    }}
                    className="h-10 max-w-36 grow rounded-lg border-2 sm:max-w-42"
                  >
                    <Link
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <item.icon
                        className="size-6!"
                        style={{ color: item.color }}
                      />
                      {item.label}
                    </Link>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Section>
  );
};

export default AboutSection;

const LocationCard = () => {
  return (
    <Card
      variant="elevated"
      className="grid aspect-4/2 grid-cols-1 border-none p-0 lg:col-start-2 lg:col-end-4"
    >
      <div className="relative aspect-4/2 size-full self-stretch overflow-hidden rounded-2xl">
        <Image
          src={locationPic}
          fill
          alt="Location"
          className="size-full object-cover"
        />

        <div className="absolute bottom-2 left-2">
          <Badge size="lg" className="bg-primary/80">
            <div className="relative size-2.5 rounded-full bg-emerald-500">
              <div className="absolute -inset-0.75 animate-pulse rounded-[inherit] bg-inherit" />
            </div>
            Cairo, Egypt
          </Badge>
        </div>
      </div>
    </Card>
  );
};

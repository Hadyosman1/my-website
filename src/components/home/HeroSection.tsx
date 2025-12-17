import { DownloadIcon, WorkflowIcon } from "lucide-react";
import ProfileCard from "../profileCard/ProfileCard";
import { Button } from "../ui/button";
import myPic from "@/../public/me.webp";

const HeroSection = () => {
  return (
    <section id="hero">
      <div className="relative flex w-full items-center">
        <div
          className="absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(125% 125% at 50% 90%, var(--background) 40%, color-mix(in oklch, var(--primary) 40%, transparent) 100%)",
          }}
        />

        {/* header height */}
        <div className="h-(--header-height)" />

        <div className="relative container grid min-h-[85vh] grid-cols-1 gap-6 pt-28 pb-14 lg:grid-cols-2 lg:gap-10">
          <div className="flex flex-col justify-center gap-4 text-center text-balance max-lg:items-center lg:text-start">
            <h1 className="text-xl leading-snug font-black md:text-2xl lg:text-4xl">
              {"Hello 👋, I'm"} <span className="text-primary">Hady Osman</span>
              <br />
              Frontend-Focused Web Developer.
            </h1>
            <p className="text-muted-foreground max-w-lg text-base font-semibold text-shadow-2xs lg:text-lg">
              I specialize in creating user-friendly digital experiences that
              work seamlessly across devices. I turn ideas into polished,
              interactive websites, focusing on both aesthetics and
              functionality to deliver value and meet the unique goals of each
              project.
            </p>
            <div className="flex flex-wrap gap-3 max-lg:flex-col lg:items-center">
              <Button
                size="lg"
                className="max-w-[220px] grow rounded-2xl text-base font-semibold shadow-xl md:h-12"
              >
                <WorkflowIcon className="size-4.5" />
                Hire Me
              </Button>
              <Button
                asChild
                variant="secondary"
                size="lg"
                className="max-w-[220px] grow rounded-2xl text-base font-semibold shadow-xl md:h-12"
              >
                <a download href="/MY_CV.pdf">
                  <DownloadIcon className="size-4.5" />
                  Download CV
                </a>
              </Button>
            </div>
          </div>

          <ProfileCard
            className="max-lg:hidden"
            enableTilt
            enableMobileTilt
            name="Hady Osman"
            title="Front-End Developer"
            handle="Hady Osman"
            status="Online"
            contactText="Contact Me"
            avatarUrl={myPic.src}
            showUserInfo={true}
            innerGradient="linear-gradient(145deg,var(-primary) 0%,var(--secondary))"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

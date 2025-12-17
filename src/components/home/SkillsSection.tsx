import TECH_STACK from "@/data/techStack";
import { navItems } from "../header/data";
import Section from "../section/Section";
import SectionHeading from "../section/SectionHeading";
import { Card } from "../ui/card";

const SkillsSection = () => {
  return (
    <Section id="skills">
      <div className="container">
        <SectionHeading
          title={navItems.skills.label}
          icon={navItems.skills.icon}
        />

        <div className="grid grid-cols-[repeat(auto-fill,minmax(140px,1fr))] gap-4 pt-14">
          {TECH_STACK.map((item) => (
            <Card
              key={item.name}
              style={{
                outlineColor: item.color,
                filter: `drop-shadow(0px 0px 10px color-mix(in oklab, ${item.color} 50%, transparent))`,
                background: `linear-gradient(to bottom right, color-mix(in oklab, ${item.color} 35%, transparent) 0% , var(--card) 60% , var(--card))`,
              }}
              className="grid aspect-3/2 place-content-center border-0 outline-2 hover:-translate-y-1 hover:scale-103"
            >
              <div className="mx-auto flex flex-col items-center justify-center gap-3 px-2">
                <item.icon className="size-14" />
                <strong
                  style={{
                    background: `linear-gradient(90deg, ${item.color},var(--card-foreground), var(--card-foreground))`,
                  }}
                  className="bg-clip-text! text-center text-transparent"
                >
                  {item.name}
                </strong>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default SkillsSection;

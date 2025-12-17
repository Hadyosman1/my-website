import Coding1Icon from "@/assets/icons/Coding1Icon";
import Link from "next/link";
import HireMeButton from "../HireMeButton";
import ThemeToggleButton from "../ThemeToggleButton";
import GradientGlow from "./GradientGlow";
import MobileMenu from "./MobileMenu";
import NavItems from "./NavItems";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 z-50 h-(--header-height) w-full px-2 pt-3">
      <div
        id="website-header"
        className="bg-card/75 text-muted-foreground border-border/50 relative mx-auto flex h-full max-w-6xl items-center justify-between gap-2 rounded-full border px-4 py-2 shadow-sm backdrop-blur-sm md:px-6"
      >
        <GradientGlow />

        <Link href="/#hero">
          <Coding1Icon className="text-primary size-12" />
          <span className="sr-only">Logo</span>
        </Link>

        <NavItems className="h-full items-center max-lg:hidden" />

        <div className="flex items-center gap-1.5">
          <HireMeButton />

          <ThemeToggleButton />

          <MobileMenu className="lg:hidden" />
        </div>
      </div>
    </header>
  );
};

export default Header;

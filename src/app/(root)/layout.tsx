import type { Metadata } from "next";
import Footer from "@/components/footer/Footer";
import Header from "@/components/header/Header";
import ScrollToTopButton from "@/components/ScrollToTopButton";

export const metadata: Metadata = {
  title: {
    template: "%s | Hady Osman's Website",
    default: "Hady Osman's Website",
  },
  description: `
      Hady Osman — a front-end developer presenting modern UI work,
      polished web projects, and essential skills,
      with an easy way to connect.
    `.slice(0, 160),
};

interface Props {
  children: React.ReactNode;
}

const Layout = ({ children }: Props) => {
  return (
    <>
      <Header />
      <main id="home-main" className="flex-1">
        {children}
      </main>
      <Footer />
      <ScrollToTopButton />
    </>
  );
};

export default Layout;

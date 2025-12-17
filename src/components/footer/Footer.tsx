"use client";

import { CONTACT_ITEMS } from "@/data/contact";
import { motion } from "motion/react";
import Link from "next/link";
import { Button } from "../ui/button";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted text-muted-foreground border-border border-t">
      <div className="container py-10 md:py-14">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-primary/15 text-primary outline-primary grid size-10 place-content-center rounded-md p-2 shadow-md outline-2">
                <span className="text-xl font-bold">&lt;/&gt;</span>
              </div>
              <h3 className="text-foreground text-lg font-bold">Hady Osman</h3>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Front-End Developer creating modern, responsive web experiences
              with attention to detail and user-focused design.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-foreground font-semibold">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              <Link
                href="#about"
                className="text-muted-foreground hover:text-foreground text-sm transition-colors"
              >
                About
              </Link>
              <Link
                href="#skills"
                className="text-muted-foreground hover:text-foreground text-sm transition-colors"
              >
                Skills
              </Link>
              <Link
                href="#projects"
                className="text-muted-foreground hover:text-foreground text-sm transition-colors"
              >
                Projects
              </Link>
              <Link
                href="#testimonials"
                className="text-muted-foreground hover:text-foreground text-sm transition-colors"
              >
                Testimonials
              </Link>
              <Link
                href="#contact"
                className="text-muted-foreground hover:text-foreground text-sm transition-colors"
              >
                Contact
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-foreground font-semibold">Contact</h4>
            <div className="flex flex-col gap-2">
              {CONTACT_ITEMS.slice(0, 3).map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground flex items-center gap-2 text-sm transition-colors"
                >
                  <item.icon className="size-4" style={{ color: item.color }} />
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Social Media */}
          <div className="space-y-4">
            <h4 className="text-foreground font-semibold">Follow Me</h4>
            <div className="flex flex-wrap gap-2">
              {CONTACT_ITEMS.map((item) => (
                <motion.div
                  key={item.id}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="secondary"
                    size="icon"
                    asChild
                    style={{
                      borderColor: item.color,
                      outlineColor: item.color,
                      background: `linear-gradient(to top right, color-mix(in oklab, ${item.color} 30%, transparent 30%), var(--card))`,
                    }}
                    className="h-10 w-10 border-2"
                  >
                    <Link
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                    >
                      <item.icon
                        className="size-5"
                        style={{ color: item.color }}
                      />
                    </Link>
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-muted-foreground border-border mt-8 border-t pt-6 pb-16 text-center text-sm">
          <p>
            © {currentYear} All rights reserved. Built with ❤️ by{" "}
            <a
              className="text-primary underline"
              target="_blank"
              rel="noopener noreferrer"
              href={
                CONTACT_ITEMS.find((item) => item.id === "github")?.href ??
                "https://github.com/Hadyosman1"
              }
            >
              Hady Osman
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CONTACT_ITEMS } from "@/data/contact";
import { navItems } from "../header/data";
import Section from "../section/Section";
import SectionHeading from "../section/SectionHeading";
import { MailIcon, MessageSquareIcon, SendIcon, UserIcon } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import Link from "next/link";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Connect to backend/API
    console.log("Form submitted:", formData);
    // Reset form
    setFormData({ name: "", email: "", message: "" });
    alert("Thank you for your message! I'll get back to you soon.");
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <Section id="contact">
      <div className="container">
        <SectionHeading
          title={navItems.contact.label}
          icon={navItems.contact.icon}
        />

        <div className="grid gap-8 pt-14 lg:grid-cols-2">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <Card variant="glowing">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquareIcon className="text-primary drop-shadow-primary drop-shadow-sm" />
                  <h3 className="font-bold">Send a Message</h3>
                </CardTitle>
                <CardDescription>
                  Fill out the form below and I'll get back to you as soon as
                  possible.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="text-card-foreground mb-2 block text-sm font-medium"
                    >
                      Name
                    </label>
                    <div className="relative">
                      <UserIcon className="text-muted-foreground absolute left-3 top-1/2 size-5 -translate-y-1/2" />
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="bg-background text-foreground border-input focus-visible:ring-ring w-full rounded-lg border px-10 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                        placeholder="Your name"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="text-card-foreground mb-2 block text-sm font-medium"
                    >
                      Email
                    </label>
                    <div className="relative">
                      <MailIcon className="text-muted-foreground absolute left-3 top-1/2 size-5 -translate-y-1/2" />
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="bg-background text-foreground border-input focus-visible:ring-ring w-full rounded-lg border px-10 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="text-card-foreground mb-2 block text-sm font-medium"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="bg-background text-foreground border-input focus-visible:ring-ring w-full rounded-lg border px-4 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 resize-none"
                      placeholder="Your message here..."
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    <SendIcon className="mr-2 size-4" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="flex flex-col gap-4"
          >
            <Card variant="glowing">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MailIcon className="text-primary drop-shadow-primary drop-shadow-sm" />
                  <h3 className="font-bold">Get in Touch</h3>
                </CardTitle>
                <CardDescription>
                  Prefer to reach out directly? Use any of these methods.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-3">
                  {CONTACT_ITEMS.map((item) => (
                    <Button
                      key={item.id}
                      variant="secondary"
                      size="lg"
                      asChild
                      style={{
                        borderColor: item.color,
                        outlineColor: item.color,
                        background: `linear-gradient(to top right, color-mix(in oklab, ${item.color} 30%, transparent 30%), var(--card))`,
                      }}
                      className="h-12 justify-start border-2"
                    >
                      <Link
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <item.icon
                          className="mr-3 size-5"
                          style={{ color: item.color }}
                        />
                        <span className="font-semibold">{item.label}</span>
                      </Link>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card variant="glowing">
              <CardHeader>
                <CardTitle className="font-bold">Response Time</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  I typically respond within 24-48 hours. For urgent matters,
                  please use WhatsApp or call directly.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </Section>
  );
};

export default ContactSection;

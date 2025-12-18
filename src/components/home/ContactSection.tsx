"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CONTACT_ITEMS } from "@/data/contact";
import {
  CheckCircleIcon,
  ClockIcon,
  MessageSquareIcon,
  PhoneIcon,
  ZapIcon,
} from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import ContactForm from "../contact/ContactForm";
import Section from "../section/Section";
import { toast } from "sonner";

const ContactSection = () => {
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSuccess = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 5000);
  };

  const handleError = (error: Error) => {
    toast.error(`Error: ${error.message}`);
  };

  return (
    <Section id="contact" className="relative">
      {/* Background gradient */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: `radial-gradient(
            125% 125% at 50% 50%,
            var(--background) 40%,
            color-mix(in oklch, var(--primary) 20%, transparent) 100%
          )`,
        }}
      />

      <div className="relative container">
        {/* Hero CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="pt-8 pb-12 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold md:text-4xl lg:text-5xl">
            Ready to Build Something{" "}
            <span className="from-primary to-primary/60 bg-linear-to-r bg-clip-text text-transparent">
              Amazing?
            </span>
          </h2>
          <p className="text-muted-foreground mx-auto mb-8 max-w-2xl text-lg md:text-xl">
            Let&apos;s turn your vision into a stunning, high-performing web
            experience. Get in touch and let&apos;s discuss your project.
          </p>

          {/* Trust Indicators */}
          <div className="mb-8 flex flex-wrap items-center justify-center gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="flex items-center gap-2"
            >
              <CheckCircleIcon className="text-primary size-5" />
              <span className="text-sm font-medium">Fast Response</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="flex items-center gap-2"
            >
              <ZapIcon className="text-primary size-5" />
              <span className="text-sm font-medium">Quick Turnaround</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
              className="flex items-center gap-2"
            >
              <ClockIcon className="text-primary size-5" />
              <span className="text-sm font-medium">24-48h Response</span>
            </motion.div>
          </div>
        </motion.div>

        <div className="grid items-start gap-8 pt-8 lg:grid-cols-2">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <Card variant="glowing" className="h-full">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <MessageSquareIcon className="text-primary drop-shadow-primary size-6 drop-shadow-sm" />
                    <h3 className="font-bold">Send a Message</h3>
                  </CardTitle>
                  <Badge
                    variant="secondary"
                    className="bg-primary/20 text-primary"
                  >
                    Quick Response
                  </Badge>
                </div>
                <CardDescription className="text-base">
                  Fill out the form below and I&apos;ll get back to you within
                  24 hours.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {showSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-primary/10 mb-4 rounded-lg p-4 text-center"
                  >
                    <p className="text-primary font-semibold">
                      ✓ Thank you for your message! I&apos;ll get back to you
                      soon.
                    </p>
                  </motion.div>
                )}
                <ContactForm onSuccess={handleSuccess} onError={handleError} />
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Information & Quick Actions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="flex flex-col gap-4"
          >
            {/* Quick Contact Cards */}
            <Card variant="glowing">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <PhoneIcon className="text-primary drop-shadow-primary size-6 drop-shadow-sm" />
                  <h3 className="font-bold">Quick Contact</h3>
                </CardTitle>
                <CardDescription className="text-base">
                  Prefer to reach out directly? Choose your preferred method.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3 sm:grid-cols-2">
                  {CONTACT_ITEMS.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <Button
                        variant="secondary"
                        size="lg"
                        asChild
                        style={{
                          borderColor: item.color,
                          outlineColor: item.color,
                          background: `linear-gradient(to top right, color-mix(in oklab, ${item.color} 30%, transparent 30%), var(--card))`,
                        }}
                        className="h-14 w-full justify-start border-2 transition-all hover:scale-105 hover:shadow-lg"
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
                          <div className="flex flex-col items-start">
                            <span className="text-sm font-semibold">
                              {item.label}
                            </span>
                            <span className="text-xs opacity-70">
                              {item.id === "whatsapp"
                                ? "Instant chat"
                                : item.id === "email"
                                  ? "Email me"
                                  : item.id === "phone"
                                    ? "Call now"
                                    : "Connect"}
                            </span>
                          </div>
                        </Link>
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Why Contact Card */}
            <Card variant="glowing">
              <CardHeader>
                <CardTitle className="text-xl font-bold">
                  Why Work With Me?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircleIcon className="text-primary mt-0.5 size-5 shrink-0" />
                    <span className="text-sm">
                      <strong>Fast Turnaround:</strong> Quick project delivery
                      without compromising quality
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircleIcon className="text-primary mt-0.5 size-5 shrink-0" />
                    <span className="text-sm">
                      <strong>Clear Communication:</strong> Regular updates and
                      transparent process
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircleIcon className="text-primary mt-0.5 size-5 shrink-0" />
                    <span className="text-sm">
                      <strong>Modern Stack:</strong> Latest technologies for
                      scalable solutions
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircleIcon className="text-primary mt-0.5 size-5 shrink-0" />
                    <span className="text-sm">
                      <strong>Responsive Design:</strong> Works perfectly on all
                      devices
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </Section>
  );
};

export default ContactSection;

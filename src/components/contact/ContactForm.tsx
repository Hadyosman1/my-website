"use client";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  ContactFormValues,
  contactFormSchema,
} from "@/lib/validations/contact";
import { SubmitContactRequest } from "@/services/contact";
import { zodResolver } from "@hookform/resolvers/zod";
import { MailIcon, SendIcon, UserIcon } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

interface ContactFormProps {
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}

const ContactForm = ({ onSuccess, onError }: ContactFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const handleSubmit = async (data: ContactFormValues) => {
    try {
      setIsSubmitting(true);

      await SubmitContactRequest(data);

      form.reset();
      toast.success("Message sent successfully");
      onSuccess?.();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error : new Error("An error occurred");
      onError?.(errorMessage);
      console.error("Form submission error:", error);
      toast.error("Failed to send message");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        noValidate
        className="space-y-4"
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-card-foreground text-sm font-medium">
                Name
              </FormLabel>
              <FormControl>
                <div className="relative">
                  <UserIcon className="text-muted-foreground absolute top-1/2 left-3 size-5 -translate-y-1/2" />
                  <Input placeholder="Your name" className="pl-10" {...field} />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-card-foreground text-sm font-medium">
                Email
              </FormLabel>
              <FormControl>
                <div className="relative">
                  <MailIcon className="text-muted-foreground absolute top-1/2 left-3 size-5 -translate-y-1/2" />
                  <Input
                    type="email"
                    placeholder="your.email@example.com"
                    className="pl-10"
                    {...field}
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-card-foreground text-sm font-medium">
                Message
              </FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Tell me about your project..."
                  className="min-h-28"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting}
          className="w-full text-base font-semibold"
        >
          {isSubmitting ? (
            <>
              <SendIcon className="mr-2 size-5 animate-pulse" />
              Sending...
            </>
          ) : (
            <>
              <SendIcon className="" />
              Send Message
            </>
          )}
        </Button>
      </form>
    </Form>
  );
};

export default ContactForm;

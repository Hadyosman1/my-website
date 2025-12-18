/**
 * Example React Email template for Resend
 *
 * To use this:
 * 1. Install: npm install react-email @react-email/components
 * 2. Import and use in your API route
 *
 * Example usage in route.ts:
 * import ContactEmailTemplate from '@/emails/ContactEmailTemplate';
 *
 * await resend.emails.send({
 *   from: 'Contact Form <onboarding@resend.dev>',
 *   to: ['your-email@example.com'],
 *   subject: `New Contact Form Submission from ${name}`,
 *   react: ContactEmailTemplate({ name, email, message }),
 * });
 */

import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";

interface ContactEmailTemplateProps {
  name: string;
  email: string;
  message: string;
}

export const ContactEmailTemplate = ({
  name,
  email,
  message,
}: ContactEmailTemplateProps) => {
  return (
    <Html>
      <Head />
      <Preview>New contact form submission from {name}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>New Contact Form Submission</Heading>
          <Section style={section}>
            <Text style={label}>Name:</Text>
            <Text style={value}>{name}</Text>
          </Section>
          <Section style={section}>
            <Text style={label}>Email:</Text>
            <Text style={value}>{email}</Text>
          </Section>
          <Section style={section}>
            <Text style={label}>Message:</Text>
            <Text style={value}>{message}</Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

// Email styles
const main = {
  backgroundColor: "#ffffff",
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Oxygen-Sans,Ubuntu,Cantarell,"Helvetica Neue",sans-serif',
};

const container = {
  margin: "0 auto",
  padding: "20px 0 48px",
  maxWidth: "560px",
};

const h1 = {
  color: "#333",
  fontSize: "24px",
  fontWeight: "bold",
  margin: "40px 0",
  padding: "0",
};

const section = {
  margin: "24px 0",
};

const label = {
  color: "#666",
  fontSize: "14px",
  fontWeight: "600",
  margin: "0 0 8px 0",
};

const value = {
  color: "#333",
  fontSize: "16px",
  margin: "0",
  padding: "8px 12px",
  backgroundColor: "#f5f5f5",
  borderRadius: "4px",
};

export default ContactEmailTemplate;

import { ContactFormValues } from "@/lib/validations/contact";
import emailjs from "@emailjs/browser";

export const SubmitContactRequest = async ({
  email,
  message,
  name,
}: ContactFormValues) => {
  try {
    const [emailjsResponse, apiResponse] = await Promise.allSettled([
      emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          title: "Contact Form From Your Website",
          name: `${name}`,
          user_email: `${email}`,
          message: `${message}`,
        },
        {
          publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
        },
      ),
      fetch(`/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
        }),
      }),
    ]);

    if (emailjsResponse.status === "fulfilled") {
      console.log("Email sent successfully");
    } else {
      console.log("Email not sent");
    }

    return {
      emailjsResponse,
      apiResponse,
    };
  } catch (err) {
    console.error(err);
  }
};

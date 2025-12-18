import prisma from "@/lib/prisma";
import { contactFormSchema } from "@/lib/validations/contact";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate the request body
    const validatedData = contactFormSchema.parse(body);

    await prisma.contactRequests.create({
      data: {
        name: validatedData.name.trim(),
        email: validatedData.email.trim().toLocaleLowerCase(),
        message: validatedData.message.trim(),
      },
    });

    return NextResponse.json(
      { message: "Message sent successfully" },
      { status: 200 },
    );
  } catch (error) {
    console.error("Contact form error:", error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid form data", details: error },
        { status: 400 },
      );
    }

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

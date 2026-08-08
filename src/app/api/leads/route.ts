import { NextResponse } from "next/server";

type LeadRequest = {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  domain?: string;
  candidates?: string;
  deliveryMode?: string;
  location?: string;
};

export async function POST(request: Request) {
  try {
    const body: LeadRequest = await request.json();

    const {
      name,
      email,
      phone,
      company,
      domain,
      candidates,
      deliveryMode,
      location,
    } = body;

    // Check required fields
    if (
      !name ||
      !email ||
      !phone ||
      !company ||
      !domain ||
      !candidates ||
      !deliveryMode ||
      !location
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please complete all required fields.",
        },
        {
          status: 400,
        }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid email address.",
        },
        {
          status: 400,
        }
      );
    }

    /*
      Mock lead storage.

      For this internship assignment we simulate successful
      lead capture instead of writing to the filesystem.

      This also works safely when deployed to Vercel.
    */

    const lead = {
      id: crypto.randomUUID(),

      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      company: company.trim(),

      domain,
      candidates,
      deliveryMode,
      location: location.trim(),

      createdAt: new Date().toISOString(),
    };

    // You will see this in the VS Code terminal
    console.log("New enterprise enquiry:", lead);

    return NextResponse.json(
      {
        success: true,
        message: "Thanks! Your enquiry has been received.",
        leadId: lead.id,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error("Lead API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to process your enquiry.",
      },
      {
        status: 500,
      }
    );
  }
}

import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const providerId =
      typeof body.providerId === "string" ? body.providerId.trim() : "";

    const providerName =
      typeof body.providerName === "string"
        ? body.providerName.trim()
        : "";

    const category =
      typeof body.category === "string" ? body.category.trim() : "";

    const email =
      typeof body.email === "string"
        ? body.email.trim().toLowerCase()
        : "";

    const note =
      typeof body.note === "string" ? body.note.trim() : "";

    // Validate required fields
    if (!providerId || !providerName || !category || !email) {
      return NextResponse.json(
        { error: "Please provide all required fields." },
        { status: 400 }
      );
    }

    // Validate field lengths
    if (
      providerId.length > 100 ||
      providerName.length > 150 ||
      category.length > 100 ||
      email.length > 254 ||
      note.length > 1000
    ) {
      return NextResponse.json(
        { error: "One or more fields exceed the allowed length." },
        { status: 400 }
      );
    }

    // Validate email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // Generate a unique reference ID on the server
    const referenceId = `BV-${crypto.randomUUID().toUpperCase()}`;

    const supabase = await createClient();

    const { error } = await supabase
      .from("connection_submissions")
      .insert({
        reference_id: referenceId,
        provider_id: providerId,
        provider_name: providerName,
        category,
        email,
        note: note || null,
      });

    if (error) {
      console.error("Supabase submission error:", error);

      return NextResponse.json(
        { error: "Unable to save your submission. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        referenceId,
        message: "Your submission was received successfully.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Connection submission error:", error);

    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}

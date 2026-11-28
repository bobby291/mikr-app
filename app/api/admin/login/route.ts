
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const email =
      typeof body.email === "string"
        ? body.email.trim().toLowerCase()
        : "";

    const password =
      typeof body.password === "string" ? body.password : "";

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    const { data, error } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      });

    if (error || !data.user) {
      return NextResponse.json(
        { error: "Invalid administrator credentials." },
        { status: 401 }
      );
    }

    // Confirm that the authenticated user is an administrator.
    const { data: admin, error: adminError } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", data.user.id)
      .maybeSingle();

    if (adminError || !admin) {
      await supabase.auth.signOut();

      return NextResponse.json(
        {
          error: adminError
            ? "Unable to verify administrator access."
            : "This account is not authorized to access the admin dashboard.",
        },
        { status: adminError ? 500 : 403 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Administrator authenticated successfully.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process your login request." },
      { status: 500 }
    );
  }
}

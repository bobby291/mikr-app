
import { NextResponse } from "next/server";

import { destroyAdminSession } from "@/lib/admin-auth";

export async function POST() {
  try {
    await destroyAdminSession();

    return NextResponse.json({
      success: true,
      message: "You have been logged out successfully.",
    });
  } catch (error) {
    console.error("Admin logout error:", error);

    return NextResponse.json(
      { error: "Unable to log out. Please try again." },
      { status: 500 }
    );
  }
}

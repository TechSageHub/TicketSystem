import { NextResponse } from "next/server";
import { authenticateAdmin, setSessionCookie } from "../../../../lib/auth";
import { loginSchema } from "../../../../lib/validation";

export async function POST(request) {
  try {
    const contentType = request.headers.get("content-type") || "";
    let body;

    if (contentType.includes("application/json")) {
      body = await request.json();
    } else {
      const formData = await request.formData();
      body = Object.fromEntries(formData.entries());
    }

    const payload = loginSchema.parse(body);
    const admin = await authenticateAdmin(payload.email, payload.password);

    if (!admin) {
      if (contentType.includes("application/json")) {
        return NextResponse.json({ message: "Invalid credentials." }, { status: 401 });
      }

      return NextResponse.redirect(new URL("/admin/login?error=invalid", request.url), {
        status: 303
      });
    }

    await setSessionCookie(admin);

    if (contentType.includes("application/json")) {
      return NextResponse.json({ admin });
    }

    return NextResponse.redirect(new URL("/admin", request.url), { status: 303 });
  } catch (error) {
    if (error.name === "ZodError") {
      return NextResponse.json(
        { message: "Validation failed.", errors: error.flatten() },
        { status: 400 }
      );
    }

    console.error(error);
    return NextResponse.json({ message: "Server error." }, { status: 500 });
  }
}

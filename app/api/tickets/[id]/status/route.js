import { NextResponse } from "next/server";
import { getSession } from "../../../../../lib/auth";
import { query } from "../../../../../lib/db";
import { updateStatusSchema } from "../../../../../lib/validation";

export async function PUT(request, { params }) {
  const session = await getSession();

  if (!session) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }

  const ticketId = Number(params.id);
  if (!Number.isInteger(ticketId) || ticketId < 1) {
    return NextResponse.json({ message: "Invalid ticket id." }, { status: 400 });
  }

  try {
    const body = await request.json();
    const payload = updateStatusSchema.parse(body);

    const result = await query("UPDATE tickets SET status = ? WHERE id = ?", [
      payload.status,
      ticketId
    ]);

    if (result.affectedRows === 0) {
      return NextResponse.json({ message: "Ticket not found." }, { status: 404 });
    }

    const rows = await query("SELECT * FROM tickets WHERE id = ?", [ticketId]);
    return NextResponse.json({ ticket: rows[0] });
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

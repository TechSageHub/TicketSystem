import { NextResponse } from "next/server";
import { getSession } from "../../../../lib/auth";
import { query } from "../../../../lib/db";

export async function GET(_request, { params }) {
  const session = await getSession();

  if (!session) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }

  const ticketId = Number(params.id);
  if (!Number.isInteger(ticketId) || ticketId < 1) {
    return NextResponse.json({ message: "Invalid ticket id." }, { status: 400 });
  }

  try {
    const rows = await query("SELECT * FROM tickets WHERE id = ?", [ticketId]);

    if (rows.length === 0) {
      return NextResponse.json({ message: "Ticket not found." }, { status: 404 });
    }

    return NextResponse.json({ ticket: rows[0] });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Server error." }, { status: 500 });
  }
}

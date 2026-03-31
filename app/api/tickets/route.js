import { NextResponse } from "next/server";
import { getSession } from "../../../lib/auth";
import { query } from "../../../lib/db";
import { createTicketSchema, priorities, statuses } from "../../../lib/validation";

export async function POST(request) {
  try {
    const body = await request.json();
    const payload = createTicketSchema.parse(body);

    const result = await query(
      `INSERT INTO tickets (name, email, subject, description, priority, status)
       VALUES (?, ?, ?, ?, ?, 'open')`,
      [payload.name, payload.email, payload.subject, payload.description, payload.priority]
    );

    const rows = await query("SELECT * FROM tickets WHERE id = ?", [result.insertId]);
    return NextResponse.json({ ticket: rows[0] }, { status: 201 });
  } catch (error) {
    return handleError(error);
  }
}

export async function GET(request) {
  const session = await getSession();

  if (!session) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const filters = [];
    const params = [];
    const status = searchParams.get("status");
    const priority = searchParams.get("priority");

    if (status) {
      if (!statuses.includes(status)) {
        return NextResponse.json({ message: "Invalid status filter." }, { status: 400 });
      }
      filters.push("status = ?");
      params.push(status);
    }

    if (priority) {
      if (!priorities.includes(priority)) {
        return NextResponse.json({ message: "Invalid priority filter." }, { status: 400 });
      }
      filters.push("priority = ?");
      params.push(priority);
    }

    const whereClause = filters.length ? `WHERE ${filters.join(" AND ")}` : "";
    const tickets = await query(
      `SELECT id, name, email, subject, description, priority, status, created_at
       FROM tickets
       ${whereClause}
       ORDER BY created_at DESC`,
      params
    );

    return NextResponse.json({ tickets });
  } catch (error) {
    return handleError(error);
  }
}

function handleError(error) {
  if (error.name === "ZodError") {
    return NextResponse.json(
      { message: "Validation failed.", errors: error.flatten() },
      { status: 400 }
    );
  }

  console.error(error);
  return NextResponse.json({ message: "Server error." }, { status: 500 });
}

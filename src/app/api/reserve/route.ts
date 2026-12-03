import { NextResponse } from "next/server";

/**
 * Reservation intake.
 *
 * This demo validates the request and returns success. To go live, forward to
 * your reservation platform (OpenTable / SevenRooms / Resy) and/or email the
 * maître d' — see README. No PII is persisted here.
 */
type ReservationPayload = {
  name?: string;
  email?: string;
  date?: string;
  time?: string;
  party?: string;
  occasion?: string;
  notes?: string;
};

export async function POST(request: Request) {
  let body: ReservationPayload;
  try {
    body = (await request.json()) as ReservationPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const { name, email, date, time, party } = body;

  if (!name || !email || !date || !time || !party) {
    return NextResponse.json(
      { ok: false, error: "Missing required fields" },
      { status: 422 },
    );
  }

  // Basic email sanity check
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "Invalid email" }, { status: 422 });
  }

  // TODO (production): forward `body` to OpenTable/SevenRooms/Resy or email.
  // e.g. await fetch(process.env.RESERVATION_WEBHOOK!, { method: "POST", body: JSON.stringify(body) });

  return NextResponse.json(
    { ok: true, reference: `EJ-${Date.now().toString(36).toUpperCase()}` },
    { status: 200 },
  );
}

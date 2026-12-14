import { NextResponse } from "next/server";
import { Resend } from "resend";

// CONTACT API
// Receives the contact form submission, validates it, and emails it.
//
// Design note: this is a real backend endpoint (not a third-party form
// service) so you control validation and can extend it later — rate
// limiting, storing messages in a database, etc.
//
// It is safe to run WITHOUT a Resend API key: in that case it just logs
// the message to the server terminal so the form works in development.
// Set RESEND_API_KEY in .env.local to actually send emails.

// Basic email shape check. Not exhaustive on purpose — the goal is to
// catch obvious typos, not to perfectly validate every RFC edge case.
function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  // 1. Parse the body. If it isn't valid JSON, reject early.
  let body: { name?: string; email?: string; message?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }

  // 2. Pull out and trim the fields.
  const name = (body.name || "").trim();
  const email = (body.email || "").trim();
  const message = (body.message || "").trim();

  // 3. Validate. Return a clear message the form can show the user.
  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Please fill in your name, email, and message." },
      { status: 400 }
    );
  }
  if (!isValidEmail(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  // 4. Read config from the environment.
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";

  // 5. No API key configured -> development-safe fallback: log and succeed.
  //    This lets the form work locally before Resend is set up.
  if (!apiKey || !to) {
    console.log("[contact] New message (email not configured, logging only):", {
      name,
      email,
      message,
    });
    return NextResponse.json({ ok: true });
  }

  // 6. Send the email via Resend.
  try {
    const resend = new Resend(apiKey);
    await resend.emails.send({
      from,
      to,
      reply_to: email, // so you can reply straight to the sender
      subject: `New message from ${name} (portfolio)`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] Failed to send email:", err);
    return NextResponse.json(
      { error: "Could not send your message. Please email me directly." },
      { status: 502 }
    );
  }
}

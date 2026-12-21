import { createHash } from "node:crypto";
import { put } from "@vercel/blob";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: Request) {
  let body: { email?: unknown; company?: unknown; source?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
  // Honeypot field: pretend it worked.
  if (typeof body.company === "string" && body.company.length > 0) {
    return Response.json({ ok: true });
  }
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (email.length > 254 || !EMAIL.test(email)) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return Response.json({ error: "The waitlist is not open yet. Please try again soon." }, { status: 503 });
  }
  // One private file per address, keyed by hash, so signing up twice is harmless
  // and the response never reveals whether an address was already on the list.
  const id = createHash("sha256").update(email).digest("hex").slice(0, 32);
  const source = typeof body.source === "string" ? body.source.slice(0, 40) : "site";
  try {
    await put(
      `waitlist/${id}.json`,
      JSON.stringify({ email, source, joinedAt: new Date().toISOString() }),
      { access: "private", addRandomSuffix: false, allowOverwrite: true, contentType: "application/json" }
    );
  } catch (err) {
    console.error("waitlist put failed", err);
    return Response.json({ error: "We could not save that just now. Please try again." }, { status: 500 });
  }
  return Response.json({ ok: true });
}

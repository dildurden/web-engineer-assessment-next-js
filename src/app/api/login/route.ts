import { NextResponse } from "next/server";
import crypto from "crypto";
import { secureWordStore, sessionStore } from "@/utils/store";

export async function POST(req: Request) {
  const { username, hashedPassword, secureWord } = await req.json();

  if (!username || !hashedPassword || !secureWord) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const data = secureWordStore.get(username);

  if (!data || data.secureWord !== secureWord) {
    return NextResponse.json({ error: "Invalid secure word" }, { status: 401 });
  }

  if (Date.now() - data.issuedAt > 60_000) {
    return NextResponse.json({ error: "Secure word expired" }, { status: 401 });
  }

  // Accept any hashed password for mock login
  const token = crypto.randomBytes(16).toString("hex");
  sessionStore.set(username, { token });

  return NextResponse.json({ token });
}

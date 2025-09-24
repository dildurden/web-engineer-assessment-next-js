import { NextResponse } from "next/server";
import crypto from "crypto";
import { secureWordStore } from "@/utils/store";

export async function POST(req: Request) {
  const { username } = await req.json();

  if (!username) {
    return NextResponse.json({ error: "Username required" }, { status: 400 });
  }

  const now = Date.now();
  const existing = secureWordStore.get(username);

  if (existing && now - existing.issuedAt < 10_000) {
    return NextResponse.json({ error: "Wait before requesting again" }, { status: 429 });
  }

  const secureWord = crypto
    .createHash("sha256")
    .update(username + now.toString())
    .digest("hex")
    .slice(0, 8);

  secureWordStore.set(username, { username, secureWord, issuedAt: now });

  return NextResponse.json({ secureWord });
}

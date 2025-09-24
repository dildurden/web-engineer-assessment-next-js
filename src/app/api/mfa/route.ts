import { NextResponse } from "next/server";

type MfaData = { code: string; attempts: number };
const codes = new Map<string, MfaData>();

// Generate MFA code (mock)
function generateMfaCode(username: string) {
	// For mock, create a fixed code per session
	return "123456";
}

export async function POST(req: Request) {
	const { username, code } = await req.json();

	if (!username || !code) {
		return NextResponse.json({ error: "Missing fields" }, { status: 400 });
	}

	let userData = codes.get(username);

	// If no code yet, assign one
	if (!userData) {
		userData = { code: generateMfaCode(username), attempts: 0 };
		codes.set(username, userData);
	}

	if (userData.attempts >= 3) {
		return NextResponse.json(
			{ error: "Account locked. Too many attempts" },
			{ status: 403 }
		);
	}

	if (code === userData.code) {
		return NextResponse.json({ success: true });
	} else {
		userData.attempts++;
		codes.set(username, userData);
		return NextResponse.json({ error: "Invalid code" }, { status: 401 });
	}
}

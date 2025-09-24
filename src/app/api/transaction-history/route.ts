import { NextResponse } from "next/server";

export async function GET() {
	const transactions = [];
	const types = ["Credit", "Debit", "Duit Now"];
	const to = ["Acc 4777XXXX", "Salary-Company Acc", "Acc 435XXXX"];

	for (let i = 0; i < 15; i++) {
		const transaction = {
			referenceId: `REF-${Math.floor(Math.random() * 1_000_000)}`,
			transactionType: types[Math.floor(Math.random() * types.length)],
			amount: parseFloat((Math.random() * 10000).toFixed(2)),
			date: new Date(
				Date.now() -
					Math.floor(Math.random() * 1000 * 60 * 60 * 24 * 365)
			).toLocaleDateString("en-GB", {
				day: "2-digit",
				month: "short",
				year: "numeric"
			}),
			to: to[Math.floor(Math.random() * to.length)]
		};
		transactions.push(transaction);
	}

	return NextResponse.json(transactions);
}

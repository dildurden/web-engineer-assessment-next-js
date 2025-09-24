"use client";

import { useEffect, useState } from "react";
import styles from "./dashboard.module.scss";
import { useRouter } from "next/navigation";

type Transaction = {
	referenceId: string;
	date: string;
	to: string;
	amount: number;
	transactionType: string;
};

export default function DashboardPage() {
	const [transactions, setTransactions] = useState<Transaction[]>([]);
	const [loading, setLoading] = useState(true);
	const router = useRouter();
	const viewportWidth = window.innerWidth;

	useEffect(() => {
		// Check session
		const token = localStorage.getItem("token");
		if (!token) {
			router.push("/login");
			return;
		}
		async function fetchData() {
			try {
				const res = await fetch("/api/transaction-history");
				const data = await res.json();
				setTransactions(data);
			} catch (err) {
				console.error("Error fetching transactions", err);
			} finally {
				setLoading(false);
			}
		}

		fetchData();
	}, []);
	const username = localStorage.getItem("username");
	return (
		<div className={styles.container}>
			<h1>
				Hi {username},<p>Welcome to your Dashboard</p>
			</h1>

			{loading ? (
				<p>Loading transactions...</p>
			) : (
				<table
					className={styles.table}
					style={{ maxWidth: `${viewportWidth}px` }}
				>
					<thead>
						<tr>
							<th>Date</th>
							<th>Reference ID</th>
							<th>To</th>
							<th>Amount (RM)</th>
							<th>Transaction Type</th>
						</tr>
					</thead>
					<tbody>
						{transactions.map(t => (
							<tr key={t.referenceId}>
								<td>{t.date}</td>
								<td>{t.referenceId}</td>
								<td>{t.to}</td>
								<td>{t.amount.toFixed(2)}</td>
								<td>{t.transactionType}</td>
							</tr>
						))}
					</tbody>
				</table>
			)}
		</div>
	);
}

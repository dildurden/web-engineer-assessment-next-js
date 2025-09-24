"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "../login.module.scss";
import { BackButton } from "@/components";

export default function MfaPage() {
	const [code, setCode] = useState("");
	const [error, setError] = useState<string | null>(null);
	const router = useRouter();

	async function handleSubmit(e: React.FormEvent) {
		e.preventDefault();
		setError(null);

		const username = localStorage.getItem("username");
		if (!username) {
			setError("Missing username. Please restart login.");
			return;
		}

		const res = await fetch("/api/mfa", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ username, code })
		});

		const data = await res.json();

		if (res.ok) {
			localStorage.setItem("sessionActive", "true");
			router.push("/dashboard");
		} else {
			setError(data.error || "MFA verification failed");
		}
	}

	return (
		<div className={styles.loginSection}>
			<div className={styles.titleSection}>
				<BackButton />
				<h1>Login - Multi Factor Authentication</h1>
			</div>
			<form onSubmit={handleSubmit}>
				<input
					type="text"
					value={code}
					onChange={e => setCode(e.target.value)}
					placeholder="Enter 6-digit code"
					maxLength={6}
					required
				/>
				<button
					className={styles.formButton}
					type="submit"
				>
					Verify
				</button>
			</form>

			{error && <p className={styles.error}>{error}</p>}
		</div>
	);
}

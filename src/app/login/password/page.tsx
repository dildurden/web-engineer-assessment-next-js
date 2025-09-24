"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "../login.module.scss";
import CryptoJS from "crypto-js";
import { BackButton } from "@/components";

export default function PasswordPage() {
	const [password, setPassword] = useState("");
	const [error, setError] = useState<string | null>(null);
	const router = useRouter();

	async function handleSubmit(e: React.FormEvent) {
		e.preventDefault();
		setError(null);

		const username = localStorage.getItem("username");
		const secureWord = localStorage.getItem("secureWord");

		if (!username || !secureWord) {
			setError("Missing username or secure word. Please restart login.");
			return;
		}

		// Hash password
		const hashedPassword = CryptoJS.SHA256(password).toString();

		const res = await fetch("/api/login", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ username, hashedPassword, secureWord })
		});

		const data = await res.json();

		if (res.ok) {
			// Store token for session simulation
			localStorage.setItem("token", data.token);
			router.push("/login/mfa");
		} else {
			setError(data.error || "Login failed");
		}
	}

	return (
		<div className={styles.loginSection}>
			<div className={styles.titleSection}>
				<BackButton />
				<h1>Enter your Password</h1>
			</div>

			<form onSubmit={handleSubmit}>
				<input
					type="password"
					value={password}
					onChange={e => setPassword(e.target.value)}
					placeholder="Enter password"
					required
				/>
				<button
					className={styles.formButton}
					type="submit"
				>
					Login
				</button>
			</form>

			{error && <p className={styles.error}>{error}</p>}
		</div>
	);
}

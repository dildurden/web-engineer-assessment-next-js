"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import styles from "./login.module.scss";
import { SecureWordModal } from "@/components";

export default function Login() {
	const [username, setUsername] = useState("");
	const [secureWord, setSecureWord] = useState<string | null>(null);
	const [error, setError] = useState<string | null>(null);
	const router = useRouter();

	async function handleSubmit(e: React.FormEvent) {
		e.preventDefault();

		const res = await fetch("/api/getSecureWord", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ username })
		});

		if (res.ok) {
			const data = await res.json();
			setSecureWord(data.secureWord);
			// Store secure word in localStorage
			localStorage.setItem("secureWord", data.secureWord);
			localStorage.setItem("username", username);
		} else {
			const data = await res.json();
			setError(data.error || "Failed to get secure word");
		}
	}

	return (
		<div className={styles.loginSection}>
			<h1>Login</h1>
			<form onSubmit={handleSubmit}>
				<input
					type="text"
					value={username}
					onChange={e => {
						setUsername(e.target.value);
						setError(null);
					}}
					placeholder="Enter username"
					required
				/>
				<button
					className={styles.formButton}
					type="submit"
				>
					Next
				</button>
			</form>
			{error && <p className={styles.error}>{error}</p>}

			{secureWord && (
				<SecureWordModal
					secureWord={secureWord}
					onClose={() => setSecureWord(null)}
					onNext={() => {
						setSecureWord(null);
						router.push("/login/password");
					}}
				/>
			)}
		</div>
	);
}

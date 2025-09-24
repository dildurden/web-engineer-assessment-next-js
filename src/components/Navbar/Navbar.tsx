"use client";

import { FC, useState } from "react";
import Link from "next/link";

import { usePathname } from "next/navigation";
import styles from "./Navbar.module.scss";

const Navbar: FC = () => {
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
	const pathname = usePathname();
	// Check if current path starts with "/login"
	const isLoginPage = pathname.startsWith("/login");
	const isDashboardPage = pathname.startsWith("/dashboard");

	return (
		<nav className={styles.navbar}>
			<div className={styles.container}>
				{/* Title */}
				<div className={styles.title}>
					<Link href="/">AEON</Link>
				</div>

				{/* Menu Items */}
				<div
					className={`${styles.menu} ${isMobileMenuOpen ? styles.showMenu : ""}`}
				>
					<Link
						href="/"
						onClick={() => setIsMobileMenuOpen(false)}
					>
						Showcase
					</Link>
					<Link
						href="/"
						onClick={() => setIsMobileMenuOpen(false)}
					>
						Docs
					</Link>
					<Link
						href="/"
						onClick={() => setIsMobileMenuOpen(false)}
					>
						Analytics
					</Link>
					<Link
						href="/"
						onClick={() => setIsMobileMenuOpen(false)}
					>
						Blog
					</Link>
					{!isLoginPage && !isDashboardPage && (
						<Link
							href="/login"
							className={styles.loginBtn}
							onClick={() => setIsMobileMenuOpen(false)}
						>
							Login
						</Link>
					)}
					{isDashboardPage && (
						<Link
							href="/login"
							className={styles.loginBtn}
							onClick={() => {
								setIsMobileMenuOpen(false);
								localStorage.clear();
							}}
						>
							Logout
						</Link>
					)}

					<div className={styles.search}>
						<input
							type="text"
							placeholder="Search..."
						/>
					</div>
				</div>

				{/* Hamburger / Close Icon (mobile only) */}
				<button
					className={styles.toggle}
					onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
					aria-label="Toggle menu"
				>
					{isMobileMenuOpen ? "✖" : "☰"}
				</button>
			</div>
		</nav>
	);
};

export default Navbar;

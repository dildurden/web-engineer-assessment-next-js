"use client";

import { FC } from "react";
import styles from "./BackButton.module.scss";
import { useRouter } from "next/navigation";
const BackButton: FC = () => {
	const router = useRouter();
	return (
		<button
			className={styles.backButton}
			onClick={() => router.back()}
		>
			{"<"}
		</button>
	);
};

export default BackButton;

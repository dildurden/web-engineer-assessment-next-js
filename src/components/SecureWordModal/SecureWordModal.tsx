"use client";

import { FC, useEffect, useState } from "react";
import styles from "./SecureWordModal.module.scss";

interface SecureWordModalProps {
	secureWord: string;
	onClose: () => void;
	onNext: () => void;
}

const SecureWordModal: FC<SecureWordModalProps> = ({
	secureWord,
	onClose,
	onNext
}) => {
	const [timeLeft, setTimeLeft] = useState(60);

	useEffect(() => {
		if (timeLeft <= 0) return;

		const timer = setInterval(() => {
			setTimeLeft(prev => prev - 1);
		}, 1000);

		return () => clearInterval(timer);
	}, [timeLeft]);

	return (
		<div className={styles.modalOverlay}>
			<div className={styles.modal}>
				<h2>Secure Word</h2>
				<p className={styles.word}>{secureWord}</p>
				<p className={styles.warning}>
					Expires in <strong>{timeLeft}</strong> seconds
				</p>
				<div className={styles.modalButtons}>
					<button
						onClick={onClose}
						className={styles.closeBtn}
					>
						Close
					</button>
					<button
						onClick={onNext}
						className={styles.nextBtn}
						disabled={timeLeft <= 0}
					>
						Next
					</button>
				</div>
				{timeLeft <= 0 && (
					<p className={styles.expired}>
						Secure word expired. Please try again.
					</p>
				)}
			</div>
		</div>
	);
};

export default SecureWordModal;

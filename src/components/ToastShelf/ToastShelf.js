import React from 'react';

import Toast from '../Toast';
import styles from './ToastShelf.module.css';
import { useToast } from '../../hooks/useToast';

function ToastShelf() {
	const toast = useToast();
	return (
		<ol className={styles.wrapper} role="region" aria-live="polite" aria-label="Notification">
			{toast.state.map(({ id, message, variant }) => (
				<li className={styles.toastWrapper} key={id}>
					<Toast variant={variant} onDissmiss={toast.remove(id)}>
						{message}
					</Toast>
				</li>
			))}
		</ol>
	);
}

export default ToastShelf;

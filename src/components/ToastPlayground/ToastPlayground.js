import React from 'react';

import Button from '../Button';
import ToastShelf from '../ToastShelf';
import styles from './ToastPlayground.module.css';
import { VARIANT_OPTIONS } from '../../constants';
import { useToast } from '../../hooks/useToast';

function ToastPlayground() {
	const toast = useToast();
	const [state, setState] = React.useState({ message: '', variant: VARIANT_OPTIONS[0] });

	const handleMessageChange = (event) => {
		const value = event.target.value;
		setState((prev) => ({ ...prev, message: value }));
	};

	const handleVariantChange = (event) => {
		const value = event.target.value;
		setState((prev) => ({ ...prev, variant: value }));
	};

	const onPopToast = (e) => {
		e.preventDefault();

		toast.add(state);
		setState({
			message: '',
			variant: VARIANT_OPTIONS[0],
		});
	};

	return (
		<div className={styles.wrapper}>
			<header>
				<img alt="Cute toast mascot" src="/toast.png" />
				<h1>Toast Playground</h1>
			</header>
			<ToastShelf />
			<form onSubmit={onPopToast} className={styles.controlsWrapper}>
				<div className={styles.row}>
					<label htmlFor="message" className={styles.label} style={{ alignSelf: 'baseline' }}>
						Message
					</label>
					<div className={styles.inputWrapper}>
						<textarea
							id="message"
							className={styles.messageInput}
							value={state.message}
							onChange={handleMessageChange}
						/>
					</div>
				</div>

				<div className={styles.row}>
					<div className={styles.label}>Variant</div>
					<div className={`${styles.inputWrapper} ${styles.radioWrapper}`}>
						{VARIANT_OPTIONS.map((item) => (
							<label htmlFor={`variant-${item}`} key={`variant-${item}`}>
								<input
									id={`variant-${item}`}
									type="radio"
									name="variant"
									value={item}
									checked={item === state.variant}
									onChange={handleVariantChange}
								/>
								{item}
							</label>
						))}
					</div>
				</div>

				<div className={styles.row}>
					<div className={styles.label} />
					<div className={`${styles.inputWrapper} ${styles.radioWrapper}`}>
						<Button type={'submit'}>Pop Toast!</Button>
					</div>
				</div>
			</form>
		</div>
	);
}

export default ToastPlayground;

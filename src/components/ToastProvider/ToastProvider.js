import React from 'react';
import { useEscapeKey } from '../../hooks/useEscapeKey';

export const ToastContext = React.createContext(undefined);

function ToastProvider({ children }) {
	const [state, setState] = React.useState([]);

	const add = React.useCallback(({ message, variant }) => {
		setState((prev) => [
			...prev,
			{
				message,
				variant,
				id: crypto.randomUUID(),
			},
		]);
	}, []);

	const remove = React.useCallback(
		(id) => () => {
			setState((prev) => prev.filter((item) => item.id !== id));
		},
		[],
	);

	const clear = React.useCallback(() => {
		setState([]);
	}, []);

	useEscapeKey(clear);

	return <ToastContext.Provider value={{ state, add, remove, clear }}>{children}</ToastContext.Provider>;
}

export default ToastProvider;

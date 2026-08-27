import React from 'react';
import { ToastContext } from '../components/ToastProvider';

export function useToast() {
	const context = React.useContext(ToastContext);
	if (typeof context === 'undefined') {
		throw new Error('Call useToast inside a child of ToastProvider');
	}
	return context;
}

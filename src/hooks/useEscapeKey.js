import React from 'react';

export function useEscapeKey(cb) {
	React.useEffect(() => {
		const handle = (event) => {
			if (event.key === 'Escape') {
				cb();
			}
		};
		document.addEventListener('keydown', handle);
		return () => {
			document.removeEventListener('keydown', handle);
		};
	}, [cb]);
}

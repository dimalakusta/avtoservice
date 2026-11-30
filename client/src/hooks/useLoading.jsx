import { useState, useCallback } from 'react';

function useLoading(action) {
	const [isLoading, setIsLoading] = useState(false);

	const doAction = useCallback(
		(...args) => {
			setIsLoading(true);
			return action(...args)
				.then((response) => {
					setIsLoading(false);
					return response;
				})
				.catch((error) => {
					setIsLoading(false);
					throw error;
				});
		},
		[action],
	);

	return [doAction, isLoading];
}

export default useLoading;

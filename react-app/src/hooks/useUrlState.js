import { useSearchParams } from 'react-router-dom';
import { useMemo, useCallback } from 'react';

export function useUrlState(initialState = {}) {
    const [searchParams, setSearchParams] = useSearchParams();

    const state = useMemo(() => {
        const currentState = { ...initialState };
        for (const [key, value] of searchParams.entries()) {
            if (value) {
                currentState[key] = value;
            }
        }
        return currentState;
    }, [searchParams, initialState]);

    const setState = useCallback((newState) => {
        setSearchParams((prev) => {
            const newParams = new URLSearchParams(prev);
            Object.entries(newState).forEach(([key, value]) => {
                if (value === null || value === undefined || value === '') {
                    newParams.delete(key);
                } else {
                    newParams.set(key, value);
                }
            });
            return newParams;
        });
    }, [setSearchParams]);

    return [state, setState];
}

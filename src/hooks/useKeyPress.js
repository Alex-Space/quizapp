import { useEffect } from 'react';

export const useKeyPress = (targetKey, callback) => {
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === targetKey) {
                callback();
            }
        };

        document.addEventListener('keyup', handleKeyDown);
        return () => {
            document.removeEventListener('keyup', handleKeyDown);
        };
    }, [targetKey, callback]);
};
import { useEffect } from 'react';

export const useKeyPress = (targetKey, callback) => {
    useEffect(() => {
        const handleKeyUp = e => {
            if (e.key === targetKey) {
                callback();
            }
        };

        document.addEventListener('keyup', handleKeyUp);
        return () => {
            document.removeEventListener('keyup', handleKeyUp);
        };
    }, [targetKey, callback]);
};

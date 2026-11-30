import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
    base: '/quizapp/',
    plugins: [react()],
    css: {
        modules: {
            localsConvention: 'camelCase',
        },
        devSourcemap: true,
    },
    resolve: {
        alias: {
            '@': '/src',
            '@assets': '/src/assets',
            '@components': '/src/components',
            '@contexts': '/src/contexts',
            '@hooks': '/src/hooks',
            '@mocks': '/src/mocks',
            '@pages': '/src/pages',
            '@utils': '/src/utils',
        },
    },
});

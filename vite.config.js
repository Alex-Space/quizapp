import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons';

export default defineConfig({
    plugins: [
        react(),
        createSvgIconsPlugin({
            iconDirs: [path.resolve(__dirname, 'src/assets/icons')],
            symbolId: 'icon-[name]',
        }),
    ],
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
        }
    },
    
});


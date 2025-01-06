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
});

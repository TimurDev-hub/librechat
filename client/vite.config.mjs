import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';

export default defineConfig({
    base: '/',
    plugins: [react(), tailwindcss()],
    resolve: {
        alias: {
            '@components': path.resolve(
                import.meta.dirname,
                './src/components/'
            ),
            '@css': path.resolve(import.meta.dirname, './src/css/'),
            '@layouts': path.resolve(import.meta.dirname, './src/layouts/'),
            '@pages': path.resolve(import.meta.dirname, './src/pages/'),
            '@utils': path.resolve(import.meta.dirname, './src/utils/'),
            '@middleware': path.resolve(
                import.meta.dirname,
                './src/middleware/'
            )
        }
    }
});

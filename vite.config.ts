import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react'
import { resolve } from 'path';

export default defineConfig({
    plugins: [react()],
    build: {
        lib: {
            // 指向统一导出文件
            entry: resolve(__dirname, 'src/index.ts'),
            name: 'PixiComponents',
            fileName: (format) => `zen-control-lib.${format}.js`,
        },
        rollupOptions: {
            external: ['pixi.js'],
            output: {
                globals: {
                    'pixi.js': 'PIXI',
                    'react': 'React',
                    'react-dom': 'ReactDOM',
                },
            },
        },
    },
});

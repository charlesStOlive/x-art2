import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import { bunny } from 'laravel-vite-plugin/fonts';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    // publicDir: 'public',
    // build: {
    //     copyPublicDir: false,
    // },
    plugins: [
        laravel({
            input: [
                'resources/css/filament/admin/filament.css',
                //
                'resources/css/front/front.css',
                'resources/js/front/index.js',
            ],
            assets: [
                'resources/images/**',
                'resources/fonts/**',
            ],
            refresh: true,
            fonts: [
                bunny('Instrument Sans', {
                    weights: [400, 500, 600],
                }),
            ],
        }),
        tailwindcss(),
    ],
    server: {
        watch: {
            ignored: ['**/storage/framework/views/**'],
        },
    },
});

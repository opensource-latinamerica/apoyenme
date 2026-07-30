import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'

export default defineConfig(({ mode }) => ({
  plugins: [tailwindcss()],
  build: {
    outDir: 'static/css',
    emptyOutDir: true,
    copyPublicDir: false,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'assets/css/main.css'),
      },
      output: {
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith('.css')) {
            return mode === 'development'
              ? `[name].${Date.now().toString(36)}.css`
              : '[name].[hash].css'
          }
          return mode === 'development'
            ? `[name].${Date.now().toString(36)}.[ext]`
            : '[name].[hash].[ext]'
        },
        entryFileNames: () =>
          mode === 'development'
            ? `[name].${Date.now().toString(36)}.js`
            : '[name].[hash].js',
      },
    },
    manifest: mode === 'production',
    watch: null,
  },
}))

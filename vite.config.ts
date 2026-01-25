import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            // Check specific libraries first
            if (id.includes('framer-motion')) {
              return 'motion';
            }
            if (id.includes('react-markdown') || id.includes('remark') || id.includes('rehype')) {
              return 'markdown';
            }
            if (id.includes('youtube') || id.includes('player')) {
              return 'media';
            }
            if (id.includes('react-dom') || id.includes('react-router-dom') || id.includes('/react/')) {
              return 'vendor-react';
            }
            // Aggressive splitting to find the bloat
            if (id.includes('node_modules')) {
              const parts = id.toString().split('node_modules/');
              if (parts.length > 1) {
                const pkgName = parts[1].split('/')[0].toString();
                return `vendor-${pkgName.replace('@', '').replace(/[\\/]/g, '-')}`;
              }
            }
            // Group remaining vendors
            return 'vendor';
          }
        }
      }
    }
  }
})

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import istanbul from 'vite-plugin-istanbul'; // ✅ THIS IS MISSING

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),
    istanbul({
      include: 'src/**/*.{js,jsx,ts,tsx}',
      exclude: ['node_modules', 'cypress/', 'tests/'],
      extension: ['.js', '.jsx', '.ts', '.tsx'],
      cypress: true, // important for component test coverage
    }),
  ],
  server: {
    fs: {
      strict: false
    },
  } 

})

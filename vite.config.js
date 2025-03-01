import {existsSync} from 'node:fs'
import react from '@vitejs/plugin-react'
import {defineConfig} from 'vite'
import {createWeatherHandler} from './server/weather-api.js'

if (existsSync('.env')) process.loadEnvFile('.env')

export default defineConfig({
  plugins: [react(), {
    name: 'weather-api',
    configureServer(server) {
      server.middlewares.use(createWeatherHandler())
    }
  }],
  server: {host: '127.0.0.1', port: 3106, strictPort: true},
  test: {environment: 'jsdom', testTimeout: 15000}
})

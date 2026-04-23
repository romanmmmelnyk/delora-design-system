import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import fs from 'node:fs'

function loadKeyValueEnvFile(envFilePath) {
  if (!fs.existsSync(envFilePath)) return {}
  const raw = fs.readFileSync(envFilePath, 'utf8')
  const env = {}
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eq = trimmed.indexOf('=')
    if (eq === -1) continue
    const key = trimmed.slice(0, eq).trim()
    let value = trimmed.slice(eq + 1).trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }
    env[key] = value
  }
  for (const [k, v] of Object.entries(env)) {
    if (process.env[k] === undefined) process.env[k] = v
  }
  return env
}

export default defineConfig(() => {
  const envTarget = process.env.ENV_TARGET || 'local'
  const envDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'env', envTarget)
  const envFile = path.resolve(envDir, 'commercial.env')
  const loaded = loadKeyValueEnvFile(envFile)
  const define = {}
  for (const [k, v] of Object.entries(loaded)) {
    if (k.startsWith('VITE_')) define[`import.meta.env.${k}`] = JSON.stringify(v)
  }

  return {
  plugins: [vue()],
  envDir,
  define,
  // Base path configuration - use '/' for root domain
  base: process.env.VITE_BASE_PATH || '/',
  build: {
    // Ensure assets are properly referenced
    assetsDir: 'assets',
    // Generate source maps for production debugging (optional)
    sourcemap: process.env.NODE_ENV === 'production' ? false : true,
  },
  server: {
    port: parseInt(process.env.VITE_PORT || '1412', 10),
    strictPort: false
  },
  optimizeDeps: {
    exclude: ['pinia']
  }
  }
})




import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => ({
  plugins: [react(), {
    name: 'local-progress-api',
    configureServer(server) {
      const env = loadEnv(mode, process.cwd(), ['DATABASE_URL', 'VITE_SUPABASE_'])
      for (const [name, value] of Object.entries(env)) process.env[name] ??= value
      server.middlewares.use(async (req, res, next) => {
        if (req.url?.split('?')[0] !== '/api/progress') return next()
        try {
          const { default: progress } = await server.ssrLoadModule('/api/progress.ts')
          await progress(req, res)
        } catch (error) { next(error) }
      })
    },
  }],
}))

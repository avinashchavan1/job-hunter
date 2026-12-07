// Deploys the built website (web/dist) to production on Vercel, project "jobhunter-app".
// The IDs below are not secrets: they only tell the Vercel CLI which project to deploy to.
// Log in once with `npx vercel login` (or pass --token / set VERCEL_TOKEN).
import { spawnSync } from 'child_process'

const r = spawnSync('npx', ['-y', 'vercel@latest', 'deploy', 'web/dist', '--prod', '--yes', ...process.argv.slice(2)], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
  env: { ...process.env, VERCEL_ORG_ID: 'team_nJrHIVW2YfXiwJj0HB7OSeDh', VERCEL_PROJECT_ID: 'prj_aJEdgn1TlpdPhYnJz15r0oRCndzQ' }
})
process.exit(r.status ?? 1)

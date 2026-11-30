import { spawn } from 'node:child_process';
import process from 'node:process';

console.log('\x1b[36m%s\x1b[0m', '🚀 Starting Atelier Notes Sharing Platform (Full Stack)...');

const isWin = process.platform === 'win32';

// 1. Start backend server
const server = spawn('node', ['server/src/server.js'], {
  stdio: 'inherit',
  shell: isWin
});

// 2. Start Vite dev frontend
const vite = spawn(isWin ? 'npx.cmd' : 'npx', ['vite'], {
  stdio: 'inherit',
  shell: isWin
});

function cleanup() {
  console.log('\n\x1b[33m%s\x1b[0m', 'Shutting down Atelier dev servers...');
  server.kill();
  vite.kill();
  process.exit(0);
}

process.on('SIGINT', cleanup);
process.on('SIGTERM', cleanup);
server.on('exit', (code) => {
  if (code && code !== 0) console.error(`[Server] Exited with code ${code}`);
});
vite.on('exit', (code) => {
  if (code && code !== 0) console.error(`[Vite] Exited with code ${code}`);
});

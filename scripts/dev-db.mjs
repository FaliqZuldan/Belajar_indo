// Menjalankan web secara lokal dengan database sementara (hilang saat server dimatikan).
// Pemakaian: npm run dev:db   →   kata sandi guru: sim-guru
import { spawn } from 'node:child_process';

const env = { ...process.env, LOCAL_DB: process.env.LOCAL_DB ?? 'memory', GURU_PASSWORD: process.env.GURU_PASSWORD ?? 'sim-guru' };
const child = spawn('npx', ['astro', 'dev', '--port', '4321', '--force'], { env, stdio: 'inherit', shell: true });
child.on('exit', (code) => process.exit(code ?? 0));

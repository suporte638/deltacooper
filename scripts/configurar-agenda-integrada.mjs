#!/usr/bin/env node
/**
 * Agenda integrada entre ATESA, GOLDCOOPER e DELTACOOPER.
 *
 * Configura em cada projeto da Vercel a variável AGENDA_COOPERATIVAS_INTEGRADAS com o acesso
 * aos bancos das OUTRAS duas cooperativas. As credenciais são lidas do .env de cada pasta
 * (nada de senha fica gravado neste arquivo).
 *
 * Uso (no terminal, fora do Claude, porque o `vercel link` pode fazer perguntas):
 *   node scripts/configurar-agenda-integrada.mjs              → grava em Production na Vercel
 *   node scripts/configurar-agenda-integrada.mjs --mostrar    → só imprime os valores para colar no painel
 *   --ambientes=production,preview   → ambientes da Vercel (padrão: production)
 *   --so=deltacooper,goldcooper      → grava só nestas pastas (padrão: as três)
 *
 * Depois de gravar, faça um novo deploy (Redeploy) de cada projeto para a variável valer.
 */
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { homedir } from 'node:os';

const BASE = process.env.COOPS_DIR || join(homedir(), 'Downloads', 'Trabalho');
const COOPS = [
  { nome: 'ATESA', pasta: 'atesa' },
  { nome: 'GOLDCOOPER', pasta: 'goldcooper' },
  { nome: 'DELTACOOPER', pasta: 'deltacooper' },
];
const VARIAVEL = 'AGENDA_COOPERATIVAS_INTEGRADAS';
const soMostrar = process.argv.includes('--mostrar');
const argumento = (nome) => process.argv.find((a) => a.startsWith(`--${nome}=`))?.split('=')[1];
const AMBIENTES = (argumento('ambientes') || 'production').split(',').filter(Boolean);
const SO = argumento('so')?.split(',').filter(Boolean);

function lerEnv(pasta) {
  const arquivo = join(BASE, pasta, '.env');
  const env = {};
  for (const linha of readFileSync(arquivo, 'utf8').split(/\r?\n/)) {
    const m = /^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/.exec(linha);
    if (m) env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
  }
  return env;
}

const acessos = COOPS.map((c) => {
  const env = lerEnv(c.pasta);
  return {
    ...c,
    acesso: {
      nome: c.nome,
      database: env.DB_NAME,
      user: env.DB_USER,
      password: env.DB_PASSWORD ?? env.DB_PASS ?? '',
      host: env.DB_HOST,
      port: Number(env.DB_PORT || 3306),
    },
  };
});

const vercel = (args, opcoes = {}) => execFileSync('npx', ['--yes', 'vercel', ...args], { stdio: 'inherit', ...opcoes });

for (const c of acessos) {
  const valor = JSON.stringify(acessos.filter((o) => o.pasta !== c.pasta).map((o) => o.acesso));
  const dir = join(BASE, c.pasta);
  if (SO && !SO.includes(c.pasta)) continue;

  if (soMostrar) {
    console.log(`\n=== ${c.nome} (${dir})\n${VARIAVEL}=${valor}`);
    continue;
  }

  console.log(`\n=== ${c.nome}`);
  if (!existsSync(join(dir, '.vercel', 'project.json'))) {
    console.log('Projeto ainda não vinculado à Vercel nesta pasta: escolha o projeto da cooperativa.');
    vercel(['link', '--cwd', dir]);
  }
  for (const ambiente of AMBIENTES) {
    // Remove o valor anterior, se houver (ignora erro quando ainda não existe)
    try { vercel(['env', 'rm', VARIAVEL, ambiente, '--yes', '--cwd', dir], { stdio: ['ignore', 'ignore', 'ignore'] }); } catch { /* não existia */ }
    vercel(['env', 'add', VARIAVEL, ambiente, '--cwd', dir], { input: valor, stdio: ['pipe', 'inherit', 'inherit'] });
    console.log(`${VARIAVEL} gravada em ${ambiente}.`);
  }
  console.log(`Faça o Redeploy de ${c.nome}.`);
}

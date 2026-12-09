import { pool } from '../config/database.js';

// Regiões padrão (as mesmas do ATESA, ver db/seed.sql). O banco da DELTACOOPER foi criado
// só com a estrutura: sem regiões o Cadastro de Empresas ficava com a lista vazia (QA 2026-12-09).
export const REGIOES_PADRAO = ['São Paulo', 'São José do Ribamar', 'São Luís do Maranhão', 'Recife', 'Fortaleza'];

let regioesGarantidas = false;

async function garantirRegioesPadrao() {
  if (regioesGarantidas) return;
  const [[{ total }]] = await pool.query('SELECT COUNT(*) AS total FROM regioes');
  if (Number(total) === 0) {
    await pool.query('INSERT IGNORE INTO regioes (nome) VALUES ?', [REGIOES_PADRAO.map((nome) => [nome])]);
  }
  regioesGarantidas = true;
}

export async function listarRegioes() {
  try {
    await garantirRegioesPadrao();
  } catch (e) {
    console.error('[regioes] Erro ao garantir regiões padrão:', e);
  }
  const [linhas] = await pool.query('SELECT id, nome FROM regioes ORDER BY nome');
  return linhas;
}

export async function buscarRegiaoPorId(id) {
  const [linhas] = await pool.query('SELECT id, nome FROM regioes WHERE id = ?', [id]);
  return linhas[0] ?? null;
}

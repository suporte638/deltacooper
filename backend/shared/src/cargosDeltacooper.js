/**
 * Atividades / ocupações oficiais da DELTACOOPER (logística), com CBO — lista passada pelo cliente (QA 2026-12-09).
 * Alimenta Taxas e Impostos › Cargos e Funções e, por ele, o Painel Executivo (propostas) e o Parâmetro.
 */
export const CARGOS_DELTACOOPER = [
  { cargo: 'AUXILIAR DE LOGÍSTICA', cbo: '4141-40' },
  { cargo: 'EXPEDIDOR DE MERCADORIAS / AUXILIAR DE EXPEDIÇÃO', cbo: '4141-35' },
  { cargo: 'ESTOQUISTA', cbo: '4141-25' },
  { cargo: 'ALMOXARIFE / AUXILIAR DE ALMOXARIFADO', cbo: '4141-05' },
  { cargo: 'ARMAZENISTA / AUXILIAR DE DEPÓSITO', cbo: '4141-10' },
  { cargo: 'CONFERENTE DE MERCADORIA, EXCETO CARGA E DESCARGA', cbo: '4141-20' },
  { cargo: 'SUPERVISOR DE LOGÍSTICA', cbo: '4102-40' },
  { cargo: 'AJUDANTE DE MOTORISTA', cbo: '7832-25' },
  { cargo: 'AJUDANTE DE CARGA E DESCARGA DE MERCADORIA', cbo: '7832-25' },
  { cargo: 'CARREGADOR DE ARMAZÉM', cbo: '7832-10' },
  { cargo: 'CARREGADOR DE VEÍCULOS DE TRANSPORTES TERRESTRES', cbo: '7832-15' },
  { cargo: 'CONFERENTE DE CARGA E DESCARGA', cbo: '4142-15' },
  { cargo: 'OPERADOR DE EMPILHADEIRA', cbo: '7822-20' },
  { cargo: 'EMBALADOR À MÃO', cbo: '7841-05' },
  { cargo: 'EMBALADOR À MÁQUINA', cbo: '7841-10' },
  { cargo: 'SUPERVISOR DE CARGA E DESCARGA', cbo: '3423-15' },
  { cargo: 'MOTORISTA DE CAMINHÃO — ROTAS REGIONAIS E INTERNACIONAIS', cbo: '7825-10' },
  { cargo: 'MOTORISTA CARRETEIRO', cbo: '7825-10' },
  { cargo: 'MOTORISTA DE FURGÃO OU VEÍCULO SIMILAR', cbo: '7823-10' },
  { cargo: 'CAMINHONEIRO AUTÔNOMO — ROTAS REGIONAIS E INTERNACIONAIS', cbo: '7825-05' },
  { cargo: 'MOTORISTA OPERACIONAL DE GUINCHO', cbo: '7825-15' },
  { cargo: 'MOTOCICLISTA NO TRANSPORTE DE DOCUMENTOS E PEQUENOS VOLUMES', cbo: '5191-10' },
];

/** Cargos de saúde herdados do ATESA na criação do banco: se a lista ainda for essa, é trocada pela oficial. */
export const CARGOS_HERDADOS_ATESA = ['AUXILIAR DE ENFERMAGEM', 'TECNICO DE ENFERMAGEM', 'ENFERMEIRO(A)', 'CUIDADOR', 'FISIOTERAPEUTA'];

/** Mapa CARGO → CBO (para preencher o CBO de cargos digitados/antigos). */
export const CBO_POR_CARGO = Object.fromEntries(CARGOS_DELTACOOPER.map((c) => [c.cargo, c.cbo]));

function semAcento(s) {
  return String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().trim();
}

export function obterCboCargoDeltacooper(cargo) {
  const alvo = semAcento(cargo);
  if (!alvo) return null;
  for (const c of CARGOS_DELTACOOPER) if (semAcento(c.cargo) === alvo) return c.cbo;
  for (const c of CARGOS_DELTACOOPER) {
    const k = semAcento(c.cargo);
    if (alvo.includes(k) || k.includes(alvo)) return c.cbo;
  }
  return null;
}

/**
 * Troca a lista de cargos da DELTACOOPER pela oficial quando o banco ainda tem os cargos de saúde
 * herdados do ATESA (ou nenhum cargo). Listas já ajustadas pelo usuário não são tocadas.
 */
export async function garantirCargosDeltacooper(pool, { comCbo = true } = {}) {
  const [linhas] = await pool.query(`SELECT cargo FROM cargos_referencia WHERE cooperativa = 'DELTACOOPER'`);
  const atuais = new Set(linhas.map((l) => semAcento(l.cargo)));
  const herdada = linhas.length === 0 || CARGOS_HERDADOS_ATESA.some((c) => atuais.has(c));
  const temOficial = CARGOS_DELTACOOPER.some((c) => atuais.has(semAcento(c.cargo)));
  if (!herdada || temOficial) return false;

  const conexao = await pool.getConnection();
  try {
    await conexao.beginTransaction();
    await conexao.query(`DELETE FROM cargos_referencia WHERE cooperativa = 'DELTACOOPER'`);
    const valores = CARGOS_DELTACOOPER.map((c, i) => (comCbo ? ['DELTACOOPER', c.cargo, c.cbo, i + 1] : ['DELTACOOPER', c.cargo, i + 1]));
    await conexao.query(
      comCbo
        ? `INSERT INTO cargos_referencia (cooperativa, cargo, cbo, ordem) VALUES ?`
        : `INSERT INTO cargos_referencia (cooperativa, cargo, ordem) VALUES ?`,
      [valores]
    );
    await conexao.commit();
    console.log('[cargos] Lista de cargos da DELTACOOPER atualizada para a lista oficial (logística).');
    return true;
  } catch (e) {
    await conexao.rollback();
    throw e;
  } finally {
    conexao.release();
  }
}

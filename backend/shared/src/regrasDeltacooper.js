/**
 * Regras próprias da DELTACOOPER (QA 2026-12-09). Mesmos valores do front em frontend/src/config/regrasDeltacooper.ts.
 */

/** A DELTACOOPER não usa Escalas: o cooperado inicia a jornada no App sem depender de escala cadastrada. */
export const USA_ESCALAS = false;

/**
 * Quota-parte (adesão e sistema): R$ 151,00 em 10 parcelas — 1ª de R$ 16,00 e as demais de R$ 15,00.
 * Em ra_descontos: quota_parte_valor = valor das demais parcelas; a 1ª parcela vale QUOTA_PARTE.primeira.
 */
export const QUOTA_PARTE = { total: 151, parcelas: 10, primeira: 16, demais: 15 };

/** Seguro de vida: valor fixo mensal em R$ (gravado em ra_descontos.seguro_vida_percentual por compatibilidade). */
export const SEGURO_VIDA_VALOR = 4.15;

/** Valor da próxima parcela da quota-parte, dado quantas já foram pagas. */
export function valorProximaParcelaQuota(cotasPagas) {
  return Number(cotasPagas || 0) === 0 ? QUOTA_PARTE.primeira : QUOTA_PARTE.demais;
}

/** Matrícula: sequência de quatro dígitos (0001, 0002, ...). */
export const DIGITOS_MATRICULA = 4;

export function formatarMatricula(numero) {
  return String(numero).padStart(DIGITOS_MATRICULA, '0');
}

/** CNPJ da DELTACOOPER (Caio, 2026-12-22). */
export const CNPJ_DELTACOOPER = '04113194000192';

/**
 * Contas pagadoras informadas pelo Caio (2026-12-22). Só PRÉ-PREENCHEM o cadastro da conta pagadora
 * (Financeiro → Pagamentos → Conta pagadora): a remessa usa apenas o que for conferido e salvo na tela.
 * - Itaú: Ag 0355, C/C 99641-4. Crédito em conta 30 (Salários); TED pelo SISPAG 20 — Fornecedores. Sem PIX por enquanto.
 * - Sicredi: convênio 7UDA (agência e conta não informadas).
 * - Bradesco e Santander: sem convênio (a Deltacooper não tem serviço de arquivo no Santander).
 */
export const CONTAS_PAGADORAS_SUGERIDAS = {
  '341': { cnpj: CNPJ_DELTACOOPER, razao_social: 'COOPERATIVA DE TRABALHO DELTACOOPER', agencia: '0355', conta: '99641', dac: '4', tipo_pagamento: '30', tipo_pagamento_outros: '20' },
  '748': { cnpj: CNPJ_DELTACOOPER, razao_social: 'COOPERATIVA DE TRABALHO DELTACOOPER', convenio: '7UDA', tipo_pagamento: '20', tipo_pagamento_outros: '20' },
};

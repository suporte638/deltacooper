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

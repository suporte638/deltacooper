/**
 * Regras próprias da DELTACOOPER (QA 2026-12-09). O restante do sistema segue o modelo do ATESA.
 * Mesmos valores do servidor em backend/shared/src/regrasDeltacooper.js.
 */

/** A DELTACOOPER não usa Escalas: os cooperados apontam no App sem depender de escala cadastrada. */
export const USA_ESCALAS = false;

/** Quota-parte (adesão e sistema): R$ 151,00 em 10 parcelas — 1ª de R$ 16,00 e as demais de R$ 15,00 (Estatuto Social). */
export const QUOTA_PARTE = {
  total: 151,
  parcelas: 10,
  primeira: 16,
  demais: 15,
} as const;

/** Seguro de vida: valor fixo mensal. */
export const SEGURO_VIDA_VALOR = 4.15;

const brl = (v: number) => v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** "R$ 16,00" */
export const fmtBRL = (v: number) => `R$ ${brl(v)}`;

/** Valor da parcela n (1-based). */
export function valorParcelaQuota(n: number): number {
  return n <= 1 ? QUOTA_PARTE.primeira : QUOTA_PARTE.demais;
}

/** Soma paga depois de `pagas` parcelas. */
export function valorQuotaPago(pagas: number, totalParcelas: number = QUOTA_PARTE.parcelas): number {
  const n = Math.max(0, Math.min(pagas, totalParcelas));
  return n === 0 ? 0 : QUOTA_PARTE.primeira + (n - 1) * QUOTA_PARTE.demais;
}

/** Saldo em aberto depois de `pagas` parcelas. */
export function saldoQuota(pagas: number, totalParcelas: number = QUOTA_PARTE.parcelas): number {
  return Math.max(0, valorQuotaPago(totalParcelas, totalParcelas) - valorQuotaPago(pagas, totalParcelas));
}

/** "R$ 151,00 (Cento e Cinquenta e Um Reais), em dez parcelas, sendo a primeira de R$ 16,00 e as demais de R$ 15,00" */
export const TEXTO_QUOTA_PARTE =
  `${fmtBRL(QUOTA_PARTE.total)} (Cento e Cinquenta e Um Reais), em dez parcelas, sendo a primeira de ${fmtBRL(QUOTA_PARTE.primeira)} e as demais de ${fmtBRL(QUOTA_PARTE.demais)}`;

/** "10x (1ª R$ 16,00 + 9x R$ 15,00)" */
export const TEXTO_QUOTA_CURTO =
  `${QUOTA_PARTE.parcelas}x (1ª ${fmtBRL(QUOTA_PARTE.primeira)} + ${QUOTA_PARTE.parcelas - 1}x ${fmtBRL(QUOTA_PARTE.demais)})`;

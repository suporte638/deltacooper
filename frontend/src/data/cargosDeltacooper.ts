/**
 * Atividades / ocupações oficiais da DELTACOOPER (logística), com CBO — lista passada pelo cliente (QA 2026-12-09).
 * Mesma lista do servidor (backend/shared/src/cargosDeltacooper.js). Usada como padrão quando o
 * Taxas e Impostos › Cargos e Funções ainda não respondeu.
 */
export const CARGOS_DELTACOOPER: { cargo: string; cbo: string; titulo: string }[] = [
  { cargo: 'AUXILIAR DE LOGÍSTICA', cbo: '4141-40', titulo: 'Auxiliar de logística' },
  { cargo: 'EXPEDIDOR DE MERCADORIAS / AUXILIAR DE EXPEDIÇÃO', cbo: '4141-35', titulo: 'Expedidor de mercadorias / auxiliar de expedição' },
  { cargo: 'ESTOQUISTA', cbo: '4141-25', titulo: 'Estoquista' },
  { cargo: 'ALMOXARIFE / AUXILIAR DE ALMOXARIFADO', cbo: '4141-05', titulo: 'Almoxarife / auxiliar de almoxarifado' },
  { cargo: 'ARMAZENISTA / AUXILIAR DE DEPÓSITO', cbo: '4141-10', titulo: 'Armazenista / auxiliar de depósito' },
  { cargo: 'CONFERENTE DE MERCADORIA, EXCETO CARGA E DESCARGA', cbo: '4141-20', titulo: 'Conferente de mercadoria, exceto carga e descarga' },
  { cargo: 'SUPERVISOR DE LOGÍSTICA', cbo: '4102-40', titulo: 'Supervisor de logística' },
  { cargo: 'AJUDANTE DE MOTORISTA', cbo: '7832-25', titulo: 'Ajudante de motorista' },
  { cargo: 'AJUDANTE DE CARGA E DESCARGA DE MERCADORIA', cbo: '7832-25', titulo: 'Ajudante de carga e descarga de mercadoria' },
  { cargo: 'CARREGADOR DE ARMAZÉM', cbo: '7832-10', titulo: 'Carregador de armazém' },
  { cargo: 'CARREGADOR DE VEÍCULOS DE TRANSPORTES TERRESTRES', cbo: '7832-15', titulo: 'Carregador de veículos de transportes terrestres' },
  { cargo: 'CONFERENTE DE CARGA E DESCARGA', cbo: '4142-15', titulo: 'Conferente de carga e descarga' },
  { cargo: 'OPERADOR DE EMPILHADEIRA', cbo: '7822-20', titulo: 'Operador de empilhadeira' },
  { cargo: 'EMBALADOR À MÃO', cbo: '7841-05', titulo: 'Embalador à mão' },
  { cargo: 'EMBALADOR À MÁQUINA', cbo: '7841-10', titulo: 'Embalador à máquina' },
  { cargo: 'SUPERVISOR DE CARGA E DESCARGA', cbo: '3423-15', titulo: 'Supervisor de carga e descarga' },
  { cargo: 'MOTORISTA DE CAMINHÃO — ROTAS REGIONAIS E INTERNACIONAIS', cbo: '7825-10', titulo: 'Motorista de caminhão — rotas regionais e internacionais' },
  { cargo: 'MOTORISTA CARRETEIRO', cbo: '7825-10', titulo: 'Motorista carreteiro' },
  { cargo: 'MOTORISTA DE FURGÃO OU VEÍCULO SIMILAR', cbo: '7823-10', titulo: 'Motorista de furgão ou veículo similar' },
  { cargo: 'CAMINHONEIRO AUTÔNOMO — ROTAS REGIONAIS E INTERNACIONAIS', cbo: '7825-05', titulo: 'Caminhoneiro autônomo — rotas regionais e internacionais' },
  { cargo: 'MOTORISTA OPERACIONAL DE GUINCHO', cbo: '7825-15', titulo: 'Motorista operacional de guincho' },
  { cargo: 'MOTOCICLISTA NO TRANSPORTE DE DOCUMENTOS E PEQUENOS VOLUMES', cbo: '5191-10', titulo: 'Motociclista no transporte de documentos e pequenos volumes' },
];

export const NOMES_CARGOS_DELTACOOPER = CARGOS_DELTACOOPER.map((c) => c.cargo);

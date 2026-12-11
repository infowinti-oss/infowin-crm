// Configuração do CRM Infowin. Nenhum segredo aqui: a "anon key" do Supabase é pública por desenho
// (quem protege os dados são as regras RLS do banco). Chaves de WhatsApp, e-mail e IA ficam como
// segredos das Edge Functions no Supabase, nunca neste arquivo.
window.INFOWIN_CONFIG = {
  supabaseUrl: '',       // ex.: https://xxxxxxxx.supabase.co  (projeto Supabase da Infowin)
  supabaseAnonKey: '',   // chave pública (anon / publishable) desse projeto

  // Importação automática de leads do Tally para o CRM (deixe null para desligar)
  funilLeadsId: null,    // id do funil que recebe os leads
  estagioNovoId: null,   // id da etapa "Novo lead"
  estagioMqlId: null,    // id da etapa "Qualificado (MQL)"
  tallyCorte: null,      // ISO date: só importa submissões posteriores (ex.: '2026-12-11T00:00:00Z')

  // Metas mensais do comparativo "funil atual x ideal" (valores provisórios: confirmar com a Infowin)
  metas: { leads: 100, mql: 50, agendadas: 20, realizadas: 15, vendas: 5, faturamento: 30000 },
  ticketPadrao: 5000,
};

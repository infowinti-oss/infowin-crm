// Configuração do CRM Infowin. Nenhum segredo aqui: a "anon key" do Supabase é pública por desenho
// (quem protege os dados são as regras RLS do banco). Chaves de WhatsApp, e-mail e IA ficam como
// segredos das Edge Functions no Supabase, nunca neste arquivo.
window.INFOWIN_CONFIG = {
  supabaseUrl: 'https://dghzyqbluobdvyzyychh.supabase.co',       // projeto Supabase da Infowin
  supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRnaHp5cWJsdW9iZHZ5enl5Y2hoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcwMTMxMTIsImV4cCI6MjExMjU4OTExMn0.rqGxtGobAW1DwJa7g4UGPX-x_7UXCy5AxB-clZM1azo',   // chave pública (anon / publishable) desse projeto

  // Importação automática de leads do Tally para o CRM (deixe null para desligar)
  funilLeadsId: 1,    // id do funil que recebe os leads
  estagioNovoId: 7,   // id da etapa "Novo lead"
  estagioMqlId: 6,    // id da etapa "Qualificado (MQL)"
  tallyCorte: '2026-12-11T00:00:00Z',     // ISO date: só importa submissões posteriores (ex.: '2026-12-11T00:00:00Z')

  // Metas mensais do comparativo "funil atual x ideal" (valores provisórios: confirmar com a Infowin)
  metas: { leads: 100, mql: 50, agendadas: 20, realizadas: 15, vendas: 5, faturamento: 30000 },
  ticketPadrao: 5000,
};

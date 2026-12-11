# CRM Infowin

CRM comercial da Infowin Tecnologia: painel, funis/kanban, calendário, formulários (Tally), análise, arquivos (estilo Drive), WhatsApp, IA SDR e e-mails.
Página única (`index.html`) + `config.js`; sem build.

## O que tem
Dashboard · CRM (funis, cards, atividades, score) · Análise · Arquivos · WhatsApp · IA SDR · E-mails · **Configurações** (perfil, foto, senha e usuários).

## O que foi retirado (versão da Demanda Infinita)
Calendário · Geração de demanda (a importação de leads do Tally continua rodando por trás) · Contrato · Plano de 30 dias · Playbook de mensagens e agente "tirar dúvidas" · Instagram · YouTube · Eventos.

## Estado atual
- **Banco no ar:** projeto Supabase `infowin-crm` (organização "Infowin - cliente", região São Paulo). A estrutura completa (44 tabelas/views, regras de acesso RLS, 35 funções, gatilhos e o bucket de arquivos) está em `backend/schema.sql`, sem nenhum dado de outra empresa.
- **Dados iniciais:** 4 funis ([SDR] Leads, [Closer] Reuniões, Perdidos, Ganhos), métricas do checklist e um usuário administrador. IA SDR e e-mails começam **desligados**.
- **Importação do Tally** ligada ao funil [SDR] Leads (ids em `config.js`).
- A chave em `config.js` é a pública (anon), segura por desenho.

## O que ainda falta
1. **Edge Functions** (já publicada: `gerenciar-usuarios`, em `backend/functions/`). Faltam: WhatsApp `evolution-proxy`, Tally `tally-proxy`, IA `ia-conversa`/`ia-sdr`, e-mail): sem elas, Formulário, WhatsApp, IA SDR e E-mails abrem mas não conectam.
2. **Segredos** dessas funções (WhatsApp, Tally, e-mail, modelo de IA): configurados só no Supabase, nunca no front.
3. **Transferir o projeto** para a conta do Luciney (hoje está na conta da Demanda Infinita).

## Metas
`config.js › metas` tem valores provisórios (100 / 50 / 20 / 15 / 5 / R$ 30 mil). Confirmar com a Infowin.

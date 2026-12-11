# CRM Infowin

CRM comercial da Infowin Tecnologia: painel, funis/kanban, calendário, formulários (Tally), análise, arquivos (estilo Drive), WhatsApp, IA SDR e e-mails.
Página única (`index.html`) + `config.js`; sem build.

## O que tem
Dashboard · CRM (funis, cards, atividades, score) · Calendário · Formulário (Tally) · Análise · Arquivos · WhatsApp · IA SDR · E-mails.

## O que foi retirado (versão da Demanda Infinita)
Contrato · Plano de 30 dias · Playbook de mensagens e agente "tirar dúvidas" · Instagram · YouTube · Eventos.

## Estado atual
Front pronto, com a identidade da Infowin. **Ainda não conectado a um banco**: `config.js` está com a URL do Supabase vazia, então o login mostra "falta preencher config.js". Nenhum dado nem chave de outra empresa está neste repositório.

## O que falta para funcionar (backend próprio da Infowin)
1. **Projeto Supabase da Infowin** (Auth + Postgres + Storage). Preencher `supabaseUrl` e `supabaseAnonKey` em `config.js` (a anon key é pública por desenho; quem protege é o RLS).
2. **Tabelas** usadas pelo front (prefixo `com_`): arquivos, atividades, campos_personalizados, card_atividades, card_tags, cards, checklist_lembretes_vistos, checklist_metricas, checklist_registros, estagios, fechamento_mensal, funis, funis_prefs, integracoes_saude, isca_desempenho, iscas_map, negocios, notif_lidas, novidades_vistas, perfis, reunioes_pendentes, score_hist, tags, tally_processados, whatsapp_conversa_tags, whatsapp_conversas, whatsapp_instancias, whatsapp_lista, whatsapp_mensagens, whatsapp_nomes, whatsapp_respostas. **Funções (RPC):** em_gatilho_painel, em_painel, em_sync_contatos, ia_config_set, ia_modelo_set, ia_painel, relatorio_diario, tag_da_isca.
3. **Edge Functions**: `evolution-proxy` (WhatsApp), `tally-proxy` (leitura dos formulários), `ia-conversa` (IA SDR), `email-teste` + motor de e-mail.
4. **Segredos** (só como secrets das Edge Functions, nunca no front): chave do WhatsApp, Tally, e-mail (Resend ou similar), modelo de IA.
5. **Importação do Tally → CRM**: preencher `funilLeadsId`, `estagioNovoId`, `estagioMqlId` em `config.js` depois de criar o funil. Enquanto estiverem `null`, a importação fica desligada.

## Metas
`config.js › metas` tem valores provisórios (100 / 50 / 20 / 15 / 5 / R$ 30 mil). Confirmar com a Infowin.

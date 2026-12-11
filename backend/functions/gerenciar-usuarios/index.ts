// Gerencia usuários do CRM Infowin. Só administradores (com_perfis.papel = 'admin') podem chamar.
import { createClient } from 'jsr:@supabase/supabase-js@2';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const resp = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });
const PAPEIS = ['admin', 'sdr', 'vendedor'];

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return resp(405, { erro: 'método não permitido' });

  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  const token = (req.headers.get('Authorization') || '').replace('Bearer ', '');
  const { data: { user } } = await admin.auth.getUser(token);
  if (!user) return resp(401, { erro: 'sessão inválida' });
  const { data: eu } = await admin.from('com_perfis').select('papel').eq('id', user.id).maybeSingle();
  if (!eu || eu.papel !== 'admin') return resp(403, { erro: 'só administrador pode gerenciar usuários' });

  let b: any;
  try { b = await req.json(); } catch { return resp(400, { erro: 'corpo inválido' }); }

  if (b.acao === 'criar') {
    const email = String(b.email || '').trim().toLowerCase();
    const nome = String(b.nome || '').trim();
    const senha = String(b.senha || '');
    const papel = String(b.papel || 'vendedor');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return resp(400, { erro: 'e-mail inválido' });
    if (!nome) return resp(400, { erro: 'informe o nome' });
    if (senha.length < 6) return resp(400, { erro: 'a senha precisa ter pelo menos 6 caracteres' });
    if (!PAPEIS.includes(papel)) return resp(400, { erro: 'papel inválido' });
    const { data, error } = await admin.auth.admin.createUser({ email, password: senha, email_confirm: true });
    if (error || !data.user) {
      const jaExiste = /already|registered/i.test(error?.message || '');
      return resp(400, { erro: jaExiste ? 'já existe um usuário com esse e-mail' : (error?.message || 'falha ao criar') });
    }
    const { error: e2 } = await admin.from('com_perfis').upsert({ id: data.user.id, nome, papel, email });
    if (e2) { await admin.auth.admin.deleteUser(data.user.id); return resp(500, { erro: e2.message }); }
    return resp(200, { ok: true, id: data.user.id });
  }

  if (b.acao === 'senha') {
    if (!b.id || String(b.senha || '').length < 6) return resp(400, { erro: 'senha precisa ter pelo menos 6 caracteres' });
    const { error } = await admin.auth.admin.updateUserById(b.id, { password: String(b.senha) });
    return error ? resp(400, { erro: error.message }) : resp(200, { ok: true });
  }

  if (b.acao === 'papel') {
    if (!b.id || !PAPEIS.includes(b.papel)) return resp(400, { erro: 'dados inválidos' });
    if (b.id === user.id && b.papel !== 'admin') return resp(400, { erro: 'você não pode tirar o próprio acesso de administrador' });
    const { error } = await admin.from('com_perfis').update({ papel: b.papel }).eq('id', b.id);
    return error ? resp(400, { erro: error.message }) : resp(200, { ok: true });
  }

  return resp(400, { erro: 'ação desconhecida' });
});

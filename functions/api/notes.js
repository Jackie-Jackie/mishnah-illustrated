const KV_KEY = 'notes-all';

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function checkPin(request, env) {
  const expected = String(env.NOTES_PIN || '').trim();
  if (!expected) return { ok: false, status: 503, error: 'NOTES_PIN is not configured' };
  const provided = String(request.headers.get('X-Notes-Pin') || '').trim();
  if (!provided || provided !== expected) {
    return { ok: false, status: 401, error: 'קוד PIN שגוי' };
  }
  return { ok: true };
}

async function readNotes(env) {
  const raw = await env.NOTES_KV.get(KV_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeNotes(env, notes) {
  await env.NOTES_KV.put(KV_KEY, JSON.stringify(notes));
}

export async function onRequest(context) {
  const { request, env } = context;

  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204 });
  }

  if (!env.NOTES_KV) {
    return json({ ok: false, error: 'NOTES_KV binding missing' }, 503);
  }

  const auth = checkPin(request, env);
  if (!auth.ok) {
    return json({ ok: false, error: auth.error }, auth.status);
  }

  const url = new URL(request.url);

  if (request.method === 'GET') {
    const tractate = url.searchParams.get('tractate');
    const notes = await readNotes(env);
    const filtered = tractate ? notes.filter((n) => n.tractate === tractate) : notes;
    return json({ ok: true, notes: filtered });
  }

  if (request.method === 'POST') {
    let body;
    try {
      body = await request.json();
    } catch {
      return json({ ok: false, error: 'Invalid JSON body' }, 400);
    }

    const text = String(body.text || '').trim();
    const tractate = String(body.tractate || 'uktzin').trim();
    const pageId = String(body.pageId || '').trim();
    const pageLabel = String(body.pageLabel || pageId).trim();
    const category = String(body.category || 'איור').trim();

    if (!text || !pageId) {
      return json({ ok: false, error: 'חובה להזין תוכן הערה ומזהה עמוד' }, 400);
    }

    const now = new Date().toISOString();
    const note = {
      id: `n_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
      tractate,
      pageId,
      pageLabel,
      category,
      text: text.slice(0, 2000),
      status: 'open',
      agentReply: '',
      createdAt: now,
      updatedAt: now,
    };

    const notes = await readNotes(env);
    notes.unshift(note);
    await writeNotes(env, notes);
    return json({ ok: true, note, notes }, 201);
  }

  if (request.method === 'PATCH') {
    let body;
    try {
      body = await request.json();
    } catch {
      return json({ ok: false, error: 'Invalid JSON body' }, 400);
    }

    const id = String(body.id || '').trim();
    if (!id) return json({ ok: false, error: 'Missing note id' }, 400);

    const notes = await readNotes(env);
    const idx = notes.findIndex((n) => n.id === id);
    if (idx === -1) return json({ ok: false, error: 'הערה לא נמצאה' }, 404);

    const prev = notes[idx];
    const updated = {
      ...prev,
      text: typeof body.text === 'string' ? body.text.trim().slice(0, 2000) : prev.text,
      category: typeof body.category === 'string' ? body.category.trim() : prev.category,
      status:
        body.status === 'open' || body.status === 'resolved' ? body.status : prev.status,
      agentReply:
        typeof body.agentReply === 'string'
          ? body.agentReply.trim().slice(0, 2000)
          : prev.agentReply,
      updatedAt: new Date().toISOString(),
    };
    notes[idx] = updated;
    await writeNotes(env, notes);
    return json({ ok: true, note: updated, notes });
  }

  if (request.method === 'DELETE') {
    const id = String(url.searchParams.get('id') || '').trim();
    if (!id) return json({ ok: false, error: 'Missing id' }, 400);

    const notes = await readNotes(env);
    const next = notes.filter((n) => n.id !== id);
    if (next.length === notes.length) {
      return json({ ok: false, error: 'הערה לא נמצאה' }, 404);
    }
    await writeNotes(env, next);
    return json({ ok: true, deletedId: id, notes: next });
  }

  return json({ ok: false, error: 'Method not allowed' }, 405);
}

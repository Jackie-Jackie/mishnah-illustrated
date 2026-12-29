import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const notesDir = path.join(root, 'notes');
const jsonOut = path.join(notesDir, 'review-notes.json');
const mdOut = path.join(notesDir, 'review-notes.md');

const KV_NAMESPACE_ID = 'e360e9e343814bf488c3a1e0d01da68e';
const KV_KEY = 'notes-all';
const CF_PROFILE = 'personal';
const EXPECTED_EMAIL = 'jackjack2601@gmail.com';

const cfBin = path.join(path.dirname(process.execPath), 'node_modules', 'cf', 'bin', 'cf');

function runCf(args) {
  return execFileSync(process.execPath, [cfBin, ...args], {
    encoding: 'utf8',
    stdio: ['pipe', 'pipe', 'pipe'],
  });
}

function assertPersonalAccount() {
  const whoami = JSON.parse(runCf(['auth', 'whoami', '--profile', CF_PROFILE]));
  if (whoami.email !== EXPECTED_EMAIL) {
    throw new Error(
      `Identity isolation abort: expected ${EXPECTED_EMAIL} on profile "${CF_PROFILE}", got "${whoami.email}"`
    );
  }
}

function fetchNotesFromKv() {
  try {
    const raw = runCf([
      'kv',
      'keys',
      'get',
      KV_KEY,
      '--namespace-id',
      KV_NAMESPACE_ID,
      '--profile',
      CF_PROFILE,
      '--text',
    ]);
    const trimmed = raw.trim();
    if (!trimmed) return [];
    const parsed = JSON.parse(trimmed);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    const msg = `${err.stdout || ''}\n${err.stderr || ''}\n${err.message || ''}`;
    if (msg.includes('404') || msg.includes('10009') || msg.includes('not found')) {
      return [];
    }
    throw err;
  }
}

function saveNotesToKv(notes) {
  const tmpFile = path.join(os.tmpdir(), `mishnah-notes-${Date.now()}.json`);
  try {
    fs.writeFileSync(tmpFile, JSON.stringify(notes, null, 2), 'utf8');
    runCf([
      'kv',
      'keys',
      'update',
      KV_KEY,
      '--namespace-id',
      KV_NAMESPACE_ID,
      '--profile',
      CF_PROFILE,
      '--file',
      tmpFile,
    ]);
  } finally {
    if (fs.existsSync(tmpFile)) fs.unlinkSync(tmpFile);
  }
}

function writeLocalReports(notes) {
  fs.mkdirSync(notesDir, { recursive: true });
  fs.writeFileSync(jsonOut, JSON.stringify(notes, null, 2), 'utf8');

  const openNotes = notes.filter((n) => n.status !== 'resolved');
  const resolvedNotes = notes.filter((n) => n.status === 'resolved');

  const lines = [
    '<div dir="rtl">',
    '',
    '# הערות עריכה מסונכרנות (Cloudflare KV)',
    '',
    `עודכן לאחרונה: ${new Date().toISOString()} | פתוחות: **${openNotes.length}** | טופלו: **${resolvedNotes.length}**`,
    '',
    '## הערות פתוחות לטיפול',
    '',
  ];

  if (openNotes.length === 0) {
    lines.push('_אין כרגע הערות פתוחות._', '');
  } else {
    for (const n of openNotes) {
      lines.push(
        `### [${n.tractate} · ${n.pageLabel}] (${n.category})`,
        `- **מזהה:** \`${n.id}\` · **עמוד:** \`${n.pageId}\` · **נוצר:** ${n.createdAt}`,
        `- **הערה:** ${n.text}`,
        ''
      );
    }
  }

  lines.push('## הערות שטופלו', '');
  if (resolvedNotes.length === 0) {
    lines.push('_אין עדיין הערות שטופלו._', '');
  } else {
    for (const n of resolvedNotes) {
      lines.push(
        `- **[${n.tractate} · ${n.pageLabel}]** (\`${n.id}\`, ${n.category}): ${n.text}${
          n.agentReply ? ` -> **תשובת סוכן:** ${n.agentReply}` : ''
        }`
      );
    }
    lines.push('');
  }

  lines.push('</div>');
  fs.writeFileSync(mdOut, lines.join('\n'), 'utf8');
}

const [cmd = 'pull', arg1, ...rest] = process.argv.slice(2);
assertPersonalAccount();

if (cmd === 'pull') {
  const notes = fetchNotesFromKv();
  writeLocalReports(notes);
  const openCount = notes.filter((n) => n.status !== 'resolved').length;
  console.log(`Synced ${notes.length} note(s) (${openCount} open) -> notes/review-notes.md`);
  if (openCount > 0) {
    console.log('\nOpen notes:');
    for (const n of notes.filter((x) => x.status !== 'resolved')) {
      console.log(`  [${n.id}] ${n.tractate}/${n.pageId} (${n.category}): ${n.text}`);
    }
  }
} else if (cmd === 'resolve') {
  const noteId = arg1;
  const reply = rest.join(' ').trim();
  if (!noteId) {
    console.error('Usage: node scripts/sync-notes.mjs resolve <noteId> "<reply>"');
    process.exit(1);
  }
  const notes = fetchNotesFromKv();
  const idx = notes.findIndex((n) => n.id === noteId);
  if (idx === -1) {
    console.error(`Note not found: ${noteId}`);
    process.exit(1);
  }
  notes[idx] = {
    ...notes[idx],
    status: 'resolved',
    agentReply: reply || notes[idx].agentReply || 'טופל ועודכן.',
    updatedAt: new Date().toISOString(),
  };
  saveNotesToKv(notes);
  writeLocalReports(notes);
  console.log(`Resolved note ${noteId} and synced to Cloudflare KV.`);
} else if (cmd === 'reopen') {
  const noteId = arg1;
  if (!noteId) {
    console.error('Usage: node scripts/sync-notes.mjs reopen <noteId>');
    process.exit(1);
  }
  const notes = fetchNotesFromKv();
  const idx = notes.findIndex((n) => n.id === noteId);
  if (idx === -1) {
    console.error(`Note not found: ${noteId}`);
    process.exit(1);
  }
  notes[idx] = {
    ...notes[idx],
    status: 'open',
    updatedAt: new Date().toISOString(),
  };
  saveNotesToKv(notes);
  writeLocalReports(notes);
  console.log(`Reopened note ${noteId} and synced to Cloudflare KV.`);
} else {
  console.error('Unknown command. Use: pull | resolve <id> "<reply>" | reopen <id>');
  process.exit(1);
}

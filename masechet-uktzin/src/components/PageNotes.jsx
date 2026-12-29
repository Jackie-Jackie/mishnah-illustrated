import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Lock, MessageSquarePlus, RefreshCw, RotateCcw, Trash2, X } from 'lucide-react';

const PIN_STORAGE_KEY = 'mishnah_notes_pin_v1';
const CATEGORIES = ['איור', 'כתב ועימוד', 'הלכה וניסוח', 'רעיון'];

const PageNotesContext = createContext(null);

function resolveApiUrl() {
  return '/api/notes';
}

export function PageNotesProvider({ tractate = 'uktzin', children }) {
  const [pin, setPin] = useState(() => {
    try {
      return window.localStorage.getItem(PIN_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [unlocked, setUnlocked] = useState(false);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isLocalOffline, setIsLocalOffline] = useState(false);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activePage, setActivePage] = useState(null); // { pageId, pageLabel } or null for all

  const loadNotes = useCallback(
    async (pinToUse) => {
      const cleanPin = String(pinToUse || '').trim();
      if (!cleanPin) return false;
      setLoading(true);
      setErrorMsg('');
      try {
        const res = await fetch(`${resolveApiUrl()}?tractate=${encodeURIComponent(tractate)}`, {
          headers: { 'X-Notes-Pin': cleanPin },
        });
        const contentType = res.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) {
          setIsLocalOffline(true);
          setUnlocked(false);
          setErrorMsg('סנכרון ההערות פעיל באתר החי (mishnah-illustrated.pages.dev).');
          return false;
        }
        const data = await res.json();
        if (!res.ok || !data.ok) {
          setUnlocked(false);
          setErrorMsg(data.error || 'קוד PIN שגוי');
          return false;
        }
        setIsLocalOffline(false);
        setNotes(Array.isArray(data.notes) ? data.notes : []);
        setUnlocked(true);
        setPin(cleanPin);
        try {
          window.localStorage.setItem(PIN_STORAGE_KEY, cleanPin);
        } catch {
          // ignore storage errors
        }
        return true;
      } catch {
        setErrorMsg('לא ניתן להתחבר כרגע לשרת ההערות.');
        return false;
      } finally {
        setLoading(false);
      }
    },
    [tractate]
  );

  useEffect(() => {
    if (pin) {
      loadNotes(pin);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const addNote = useCallback(
    async ({ pageId, pageLabel, category, text }) => {
      setLoading(true);
      setErrorMsg('');
      try {
        const res = await fetch(resolveApiUrl(), {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Notes-Pin': pin,
          },
          body: JSON.stringify({ tractate, pageId, pageLabel, category, text }),
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          setErrorMsg(data.error || 'שמירת ההערה נכשלה');
          return false;
        }
        setNotes((data.notes || []).filter((n) => n.tractate === tractate));
        return true;
      } catch {
        setErrorMsg('שגיאת תקשורת בשמירת ההערה.');
        return false;
      } finally {
        setLoading(false);
      }
    },
    [pin, tractate]
  );

  const updateNoteStatus = useCallback(
    async (id, status) => {
      setLoading(true);
      setErrorMsg('');
      try {
        const res = await fetch(resolveApiUrl(), {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            'X-Notes-Pin': pin,
          },
          body: JSON.stringify({ id, status }),
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          setErrorMsg(data.error || 'עדכון הסטטוס נכשל');
          return;
        }
        setNotes((data.notes || []).filter((n) => n.tractate === tractate));
      } catch {
        setErrorMsg('שגיאת תקשורת בעדכון ההערה.');
      } finally {
        setLoading(false);
      }
    },
    [pin, tractate]
  );

  const deleteNote = useCallback(
    async (id) => {
      setLoading(true);
      setErrorMsg('');
      try {
        const res = await fetch(`${resolveApiUrl()}?id=${encodeURIComponent(id)}`, {
          method: 'DELETE',
          headers: { 'X-Notes-Pin': pin },
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          setErrorMsg(data.error || 'מחיקת ההערה נכשלה');
          return;
        }
        setNotes((data.notes || []).filter((n) => n.tractate === tractate));
      } catch {
        setErrorMsg('שגיאת תקשורת במחיקת ההערה.');
      } finally {
        setLoading(false);
      }
    },
    [pin, tractate]
  );

  const lockNotes = useCallback(() => {
    setUnlocked(false);
    setPin('');
    setNotes([]);
    try {
      window.localStorage.removeItem(PIN_STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const openForPage = useCallback((pageId, pageLabel) => {
    setActivePage(pageId ? { pageId, pageLabel } : null);
    setDrawerOpen(true);
  }, []);

  const openCountTotal = useMemo(
    () => notes.filter((n) => n.status !== 'resolved').length,
    [notes]
  );

  const value = useMemo(
    () => ({
      tractate,
      unlocked,
      notes,
      loading,
      errorMsg,
      isLocalOffline,
      openCountTotal,
      drawerOpen,
      activePage,
      setActivePage,
      setDrawerOpen,
      openForPage,
      loadNotes,
      addNote,
      updateNoteStatus,
      deleteNote,
      lockNotes,
      pin,
    }),
    [
      tractate,
      unlocked,
      notes,
      loading,
      errorMsg,
      isLocalOffline,
      openCountTotal,
      drawerOpen,
      activePage,
      openForPage,
      loadNotes,
      addNote,
      updateNoteStatus,
      deleteNote,
      lockNotes,
      pin,
    ]
  );

  return <PageNotesContext.Provider value={value}>{children}</PageNotesContext.Provider>;
}

export function usePageNotes() {
  return useContext(PageNotesContext);
}

/**
 * Quiet, print-hidden trigger button placed subtly on each book page.
 */
export function PageNoteTrigger({ pageId, pageLabel }) {
  const ctx = usePageNotes();
  if (!ctx) return null;

  const pageOpenCount = ctx.unlocked
    ? ctx.notes.filter((n) => n.pageId === pageId && n.status !== 'resolved').length
    : 0;
  const pageTotalCount = ctx.unlocked
    ? ctx.notes.filter((n) => n.pageId === pageId).length
    : 0;

  return (
    <button
      type="button"
      className={`page-note-trigger ${pageOpenCount > 0 ? 'page-note-trigger--has-open' : ''}`}
      onClick={() => ctx.openForPage(pageId, pageLabel)}
      title={`הערות עריכה לעמוד ${pageLabel}`}
    >
      <MessageSquarePlus size={13} />
      <span>
        {pageOpenCount > 0
          ? `${pageOpenCount} פתוחות`
          : pageTotalCount > 0
            ? `${pageTotalCount} הערות`
            : 'הערה'}
      </span>
    </button>
  );
}

export function PageNotesDrawer() {
  const ctx = usePageNotes();
  const [pinInput, setPinInput] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [text, setText] = useState('');
  const [viewAll, setViewAll] = useState(false);

  useEffect(() => {
    if (!ctx?.drawerOpen) return;
    setViewAll(!ctx.activePage);
  }, [ctx?.drawerOpen, ctx?.activePage]);

  if (!ctx || !ctx.drawerOpen) return null;

  const visibleNotes = viewAll || !ctx.activePage
    ? ctx.notes
    : ctx.notes.filter((n) => n.pageId === ctx.activePage.pageId);

  const handleUnlock = async (e) => {
    e.preventDefault();
    if (!pinInput.trim()) return;
    const ok = await ctx.loadNotes(pinInput.trim());
    if (ok) setPinInput('');
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    const targetId = ctx.activePage?.pageId || 'general';
    const targetLabel = ctx.activePage?.pageLabel || 'כללי למסכת';
    const ok = await ctx.addNote({
      pageId: targetId,
      pageLabel: targetLabel,
      category,
      text: text.trim(),
    });
    if (ok) setText('');
  };

  return (
    <div
      className="drawer-backdrop notes-drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="הערות עריכה מסונכרנות"
      onClick={() => ctx.setDrawerOpen(false)}
    >
      <div className="drawer-panel notes-drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <div className="notes-drawer-title">הערות עריכה מסונכרנות</div>
            <div className="notes-drawer-sub">
              {ctx.activePage && !viewAll
                ? ctx.activePage.pageLabel
                : `כל ההערות במסכת (${ctx.notes.length})`}
            </div>
          </div>
          <div className="notes-header-actions">
            {ctx.unlocked && (
              <button
                type="button"
                className="btn-quiet"
                onClick={() => ctx.loadNotes(ctx.pin)}
                title="רענן מהענן"
                disabled={ctx.loading}
              >
                <RefreshCw size={14} />
              </button>
            )}
            <button
              type="button"
              className="btn-quiet"
              onClick={() => ctx.setDrawerOpen(false)}
              aria-label="סגור"
            >
              <X size={15} />
            </button>
          </div>
        </div>

        <div className="drawer-scroll">
          {!ctx.unlocked ? (
            <form className="notes-pin-box" onSubmit={handleUnlock}>
              <div className="notes-pin-icon">
                <Lock size={20} />
              </div>
              <div className="notes-pin-heading">כניסה להערות האישיות</div>
              <p className="notes-pin-desc">
                ההערות נשמרות בענן האישי ב-Cloudflare ומסתנכרנות ישירות מול הסוכן. הזן קוד PIN
                פעם אחת במכשיר זה:
              </p>
              <input
                type="password"
                inputMode="numeric"
                autoComplete="off"
                className="notes-pin-input"
                placeholder="קוד PIN"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
              />
              {ctx.errorMsg && <div className="notes-error">{ctx.errorMsg}</div>}
              <button type="submit" className="btn-quiet btn-pdf notes-submit-btn" disabled={ctx.loading}>
                {ctx.loading ? 'בודק...' : 'פתיחה וסנכרון'}
              </button>
            </form>
          ) : (
            <>
              <div className="notes-scope-tabs">
                {ctx.activePage && (
                  <button
                    type="button"
                    className={`notes-scope-tab ${!viewAll ? 'active' : ''}`}
                    onClick={() => setViewAll(false)}
                  >
                    העמוד הנוכחי
                  </button>
                )}
                <button
                  type="button"
                  className={`notes-scope-tab ${viewAll || !ctx.activePage ? 'active' : ''}`}
                  onClick={() => setViewAll(true)}
                >
                  כל המסכת ({ctx.openCountTotal} פתוחות)
                </button>
              </div>

              <form className="notes-compose-form" onSubmit={handleAdd}>
                <div className="notes-compose-target">
                  יעד: <strong>{ctx.activePage?.pageLabel || 'כללי למסכת עוקצין'}</strong>
                </div>
                <div className="notes-cat-chips">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      className={`notes-cat-chip ${category === cat ? 'active' : ''}`}
                      onClick={() => setCategory(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                <textarea
                  className="notes-textarea"
                  rows={3}
                  placeholder="כתוב הערה על איור, ניסוח, כתב או עיצוב..."
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />
                {ctx.errorMsg && <div className="notes-error">{ctx.errorMsg}</div>}
                <button
                  type="submit"
                  className="btn-quiet btn-pdf notes-submit-btn"
                  disabled={ctx.loading || !text.trim()}
                >
                  {ctx.loading ? 'שומר...' : 'שמור הערה לסנכרון'}
                </button>
              </form>

              <div className="notes-list">
                {visibleNotes.length === 0 ? (
                  <div className="notes-empty">אין עדיין הערות בתצוגה זו.</div>
                ) : (
                  visibleNotes.map((n) => {
                    const isResolved = n.status === 'resolved';
                    return (
                      <article
                        key={n.id}
                        className={`note-card ${isResolved ? 'note-card--resolved' : ''}`}
                      >
                        <div className="note-card-head">
                          <span className="note-cat-badge">{n.category}</span>
                          <span className="note-page-ref">{n.pageLabel}</span>
                          <span
                            className={`note-status-badge ${
                              isResolved ? 'note-status--done' : 'note-status--open'
                            }`}
                          >
                            {isResolved ? 'טופל' : 'פתוח'}
                          </span>
                        </div>
                        <p className="note-card-text">{n.text}</p>
                        {n.agentReply && (
                          <div className="note-agent-reply">
                            <strong>תגובת סוכן:</strong> {n.agentReply}
                          </div>
                        )}
                        <div className="note-card-foot">
                          <span className="note-date">
                            {new Date(n.createdAt).toLocaleString('he-IL', {
                              day: '2-digit',
                              month: '2-digit',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </span>
                          <div className="note-card-actions">
                            <button
                              type="button"
                              className="note-mini-btn"
                              onClick={() =>
                                ctx.updateNoteStatus(n.id, isResolved ? 'open' : 'resolved')
                              }
                              title={isResolved ? 'פתח מחדש' : 'סמן כטופל'}
                            >
                              {isResolved ? <RotateCcw size={13} /> : <CheckCircle2 size={13} />}
                              <span>{isResolved ? 'פתח' : 'טופל'}</span>
                            </button>
                            <button
                              type="button"
                              className="note-mini-btn note-mini-btn--danger"
                              onClick={() => ctx.deleteNote(n.id)}
                              title="מחק הערה"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })
                )}
              </div>

              <div className="notes-footer-lock">
                <button type="button" className="note-mini-btn" onClick={ctx.lockNotes}>
                  <Lock size={12} />
                  <span>נעל הערות במכשיר זה</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

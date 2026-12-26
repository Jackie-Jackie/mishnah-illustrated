import React from 'react';
import { HALACHA_CATEGORIES } from '../data/halachaCategories';
import { formatHebrew } from '../utils/hebrew';

function getCat(catId) {
  return HALACHA_CATEGORIES[catId] || null;
}

const FALLBACK_CAT = HALACHA_CATEGORIES.neither || Object.values(HALACHA_CATEGORIES)[0];

function renderCell(cell, showNikud) {
  if (cell == null) return null;
  if (typeof cell === 'string') {
    return formatHebrew(cell, showNikud);
  }
  const cat = getCat(cell.category);
  if (cell.pill && cat) {
    return (
      <span
        className="ht-pill"
        style={{
          '--pill-color': cat.color,
          '--pill-bg': cat.bg,
          '--pill-border': cat.border,
        }}
      >
        {formatHebrew(cell.text, showNikud)}
      </span>
    );
  }
  return (
    <span className={cell.strong ? 'ht-strong' : undefined} style={cat ? { color: cat.color } : undefined}>
      {formatHebrew(cell.text, showNikud)}
      {cell.sub && <span className="ht-cell-sub">{formatHebrew(cell.sub, showNikud)}</span>}
    </span>
  );
}

export function HalachicTable({ block, showNikud }) {
  if (!block) return null;
  const isBartenura = block.source === 'bartenura';
  const compactCls = block.compact ? 'ht-card--compact' : '';

  return (
    <section
      className={`ht-card ${isBartenura ? 'ht-card--bartenura' : 'ht-card--mishnah'} ${compactCls}`}
      aria-label={block.title || 'טבלה הלכתית'}
    >
      {(block.badge || block.title) && (
        <div className="ht-header">
          {block.badge && (
            <span className={`source-badge ${isBartenura ? 'source-badge--bartenura' : 'source-badge--table'}`}>
              {block.badge}
            </span>
          )}
          {block.title && (
            <h3 className="ht-title">{formatHebrew(block.title, showNikud)}</h3>
          )}
        </div>
      )}

      {block.flowStrip && block.flowStrip.length > 0 && (
        <div className="ht-flow-strip" aria-label="סדר השלבים">
          {block.flowStrip.map((step, idx) => (
            <React.Fragment key={idx}>
              <span className="ht-flow-step">{formatHebrew(step, showNikud)}</span>
              {idx < block.flowStrip.length - 1 && <span className="ht-flow-arrow" aria-hidden="true">←</span>}
            </React.Fragment>
          ))}
        </div>
      )}

      {block.type === 'table' && (
        <div className="ht-table-wrap">
          <table className={`ht-table ${block.dense ? 'ht-table--dense' : ''}`}>
            {block.columns && (
              <thead>
                <tr>
                  {block.columns.map((col, idx) => (
                    <th key={idx}>{formatHebrew(col, showNikud)}</th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {(block.rows || []).map((row, rIdx) => {
                if (row.sectionBanner) {
                  return (
                    <tr key={rIdx} className="ht-section-row">
                      <td colSpan={(block.columns || []).length || 3}>
                        {formatHebrew(row.sectionBanner, showNikud)}
                      </td>
                    </tr>
                  );
                }
                const cells = Array.isArray(row) ? row : row.cells || [];
                const rowCat = !Array.isArray(row) && row.category ? getCat(row.category) : null;
                return (
                  <tr
                    key={rIdx}
                    style={rowCat ? { '--ht-row-accent': rowCat.color } : undefined}
                    className={rowCat ? 'ht-row-accented' : undefined}
                  >
                    {cells.map((cell, cIdx) => (
                      <td key={cIdx} className={cIdx === 0 ? 'ht-col-first' : undefined}>
                        {renderCell(cell, showNikud)}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {block.type === 'timeline' && (
        <div
          className="ht-timeline"
          style={{ gridTemplateColumns: `repeat(${(block.steps || []).length}, minmax(0, 1fr))` }}
        >
          {(block.steps || []).map((st, idx) => {
            const cat = getCat(st.category) || FALLBACK_CAT;
            return (
              <div
                key={idx}
                className="ht-tl-step"
                style={{
                  '--tl-color': cat.color,
                  '--tl-bg': cat.bg,
                  '--tl-border': cat.border,
                }}
              >
                {st.kicker && <div className="ht-tl-kicker">{formatHebrew(st.kicker, showNikud)}</div>}
                <div className="ht-tl-title">{formatHebrew(st.title, showNikud)}</div>
                {st.detail && <div className="ht-tl-detail">{formatHebrew(st.detail, showNikud)}</div>}
                {st.rule && <div className="ht-tl-rule">{formatHebrew(st.rule, showNikud)}</div>}
              </div>
            );
          })}
        </div>
      )}

      {block.type === 'matrix2x2' && (
        <div className="ht-matrix-wrap">
          <div className="ht-matrix-grid">
            <div className="ht-matrix-corner">{block.cornerLabel || ''}</div>
            {(block.colHeaders || []).map((h, i) => (
              <div key={i} className="ht-matrix-colhead">{formatHebrew(h, showNikud)}</div>
            ))}
            {(block.matrixRows || []).map((mr, rIdx) => (
              <React.Fragment key={rIdx}>
                <div className="ht-matrix-rowhead">{formatHebrew(mr.rowHeader, showNikud)}</div>
                {(mr.cells || []).map((cell, cIdx) => {
                  const cat = getCat(cell.category) || FALLBACK_CAT;
                  return (
                    <div
                      key={cIdx}
                      className="ht-matrix-cell"
                      style={{
                        '--mc-color': cat.color,
                        '--mc-bg': cat.bg,
                        '--mc-border': cat.border,
                      }}
                    >
                      <div className="ht-mc-head">
                        <span className="ht-mc-title">{formatHebrew(cell.title, showNikud)}</span>
                        {cell.ref && <span className="ht-mc-ref">{cell.ref}</span>}
                      </div>
                      <div className="ht-mc-body">{formatHebrew(cell.body, showNikud)}</div>
                    </div>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}

      {block.type === 'bridge' && (
        <div
          className={`ht-bridge-grid ${
            (block.columnsData || []).length === 2 ? 'ht-bridge-grid--two' : 'ht-bridge-grid--three'
          }`}
        >
          {(block.columnsData || []).map((col, idx) => {
            const cat = getCat(col.category) || FALLBACK_CAT;
            return (
              <div
                key={idx}
                className={`ht-bridge-col ${col.highlight ? 'ht-bridge-col--center' : ''}`}
                style={{
                  '--bc-color': cat.color,
                  '--bc-bg': cat.bg,
                  '--bc-border': cat.border,
                }}
              >
                <div className="ht-bc-title">{formatHebrew(col.title, showNikud)}</div>
                {col.subtitle && <div className="ht-bc-sub">{formatHebrew(col.subtitle, showNikud)}</div>}
                {col.items && (
                  <ul className="ht-bc-list">
                    {col.items.map((item, i) => (
                      <li key={i}>{formatHebrew(item, showNikud)}</li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      )}

      {block.type === 'cards' && (
        <div
          className="ht-cards-grid"
          style={{
            gridTemplateColumns: `repeat(${Math.min(block.cols || (block.items || []).length, 4)}, minmax(0, 1fr))`,
          }}
        >
          {(block.items || []).map((item, idx) => {
            const cat = getCat(item.category) || FALLBACK_CAT;
            return (
              <div
                key={idx}
                className="ht-info-card"
                style={{
                  '--ic-color': cat.color,
                  '--ic-bg': cat.bg,
                  '--ic-border': cat.border,
                }}
              >
                <div className="ht-ic-head">
                  <span className="ht-ic-title">{formatHebrew(item.title, showNikud)}</span>
                  {item.ref && <span className="ht-ic-ref">{item.ref}</span>}
                </div>
                <div className="ht-ic-body">{formatHebrew(item.body, showNikud)}</div>
              </div>
            );
          })}
        </div>
      )}

      {block.footnote && (
        <div className="ht-footnote">{formatHebrew(block.footnote, showNikud)}</div>
      )}
    </section>
  );
}

import React from 'react';

export default function PodiumModal({
  results,
  arena,
  onClose,
  onRaceAgain,
  onRemoveWinnerAndNext
}) {
  if (!results || results.length === 0) return null;

  const winner = results[0];

  return (
    <div className="modal-backdrop">
      <div className="podium-card">
        <div className="podium-header">
          <div>
            <h2>Hasil Akhir Balapan</h2>
            <div style={{ fontSize: '0.78rem', color: '#d3eadd' }}>
              {arena.name} &bull; Pemenang: <strong>{winner.name}</strong>
            </div>
          </div>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              background: '#c89b3c',
              color: '#181a18',
              padding: '4px 10px',
              borderRadius: 4,
              fontWeight: 700,
              fontSize: '0.8rem'
            }}
          >
            1ST PLACE
          </span>
        </div>

        <div className="podium-body">
          {results.map((r, idx) => (
            <div key={r.id} className={`result-row ${idx === 0 ? 'rank-1' : ''}`}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                <span className="result-rank">#{idx + 1}</span>
                <span className="gate-pill" style={{ backgroundColor: r.silkColor }}>
                  {r.gate}
                </span>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{r.name}</div>
                  {r.triggeredSkillLog && r.triggeredSkillLog.length > 0 && (
                    <div style={{ fontSize: '0.72rem', color: 'var(--ink-secondary)' }}>
                      Skill: {r.triggeredSkillLog.map((s) => s.skillName).join(', ')}
                    </div>
                  )}
                </div>
              </div>
              <div className="result-time">
                {r.finishTime != null
                  ? `${r.finishTime.toFixed(2)}s`
                  : `${(r.progress * 100).toFixed(1)}%`}
              </div>
            </div>
          ))}
        </div>

        <div className="podium-actions">
          <button type="button" className="btn-secondary" onClick={onClose}>
            Tutup
          </button>
          {results.length > 2 && (
            <button type="button" className="btn-secondary" onClick={onRemoveWinnerAndNext}>
              Hapus Juara 1 &amp; Lanjut
            </button>
          )}
          <button
            type="button"
            className="btn-gate-start"
            style={{ width: 'auto', padding: '9px 18px', fontSize: '0.98rem' }}
            onClick={onRaceAgain}
          >
            Balap Lagi!
          </button>
        </div>
      </div>
    </div>
  );
}

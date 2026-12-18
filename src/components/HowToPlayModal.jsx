import React, { useState } from 'react';
import { GREEN_SKILLS, UMA_SKILLS } from '../data/umaSkills.js';

function SkillIcon({ colorType, category }) {
  const palette = {
    green: { bg: '#2b8a3e', border: '#8ce99a', glyph: '🌿' },
    blue: { bg: '#1971c2', border: '#74c0fc', glyph: '💧' },
    yellow: { bg: '#e6a800', border: '#ffe066', glyph: '⚡' },
    gold: { bg: '#c89b3c', border: '#fff3bf', glyph: '👑' },
    red: { bg: '#c92a2a', border: '#ffa8a8', glyph: '👁️' },
    unique: { bg: 'linear-gradient(135deg, #ae3ec9, #1c7ed6)', border: '#eebefa', glyph: '★' }
  };
  const style = palette[colorType] || palette.yellow;
  const symbol =
    category === 'Start'
      ? '🚦'
      : category === 'Recovery'
        ? '💧'
        : category === 'Debuff' || category === 'Gold Debuff'
          ? '🔻'
          : category === 'Special'
            ? '★'
            : colorType === 'green'
              ? '🏟️'
              : '👟';

  return (
    <div
      style={{
        width: 38,
        height: 38,
        borderRadius: 7,
        background: style.bg,
        border: `2px solid ${style.border}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.1rem',
        color: '#ffffff',
        flexShrink: 0,
        boxShadow: '0 2px 6px rgba(0,0,0,0.18)'
      }}
    >
      {symbol}
    </div>
  );
}

const TABS = [
  { id: 'all', label: 'Semua' },
  { id: 'green', label: 'Hijau (Pasif)' },
  { id: 'blue', label: 'Biru (Recovery)' },
  { id: 'yellow', label: 'Kuning (Speed)' },
  { id: 'gold', label: 'Emas (Rare)' },
  { id: 'red', label: 'Merah (Debuff)' },
  { id: 'unique', label: 'Special' }
];

export default function HowToPlayModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('all');

  if (!isOpen) return null;

  const greenEntries = GREEN_SKILLS.map((g) => ({
    id: g.id,
    name: g.name,
    jpName: 'パッシブスキル',
    colorType: 'green',
    category: 'Passive',
    phase: 'Sepanjang Lomba',
    description: `Aktif otomatis jika kondisi arena/cuaca/jarak cocok (Bonus Speed +${Math.round(
      (g.speedBonus - 1) * 100
    )}%).`
  }));

  const allSkills = [...UMA_SKILLS, ...greenEntries];
  const filtered =
    activeTab === 'all' ? allSkills : allSkills.filter((s) => s.colorType === activeTab);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="podium-card"
        style={{ maxWidth: 680 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="podium-header">
          <div>
            <h2>? How To Play &amp; Daftar Skill</h2>
            <div style={{ fontSize: '0.78rem', color: '#d3eadd' }}>
              Panduan Balapan, Sistem Stamina Adil &amp; Katalog Skill Uma Musume
            </div>
          </div>
          <button
            type="button"
            className="btn-secondary"
            onClick={onClose}
            style={{ fontWeight: 700 }}
          >
            Tutup &times;
          </button>
        </div>

        <div className="podium-body" style={{ maxHeight: '66vh' }}>
          {/* Quick Guide */}
          <div className="program-section" style={{ marginBottom: 4 }}>
            <div className="section-label" style={{ marginBottom: 6 }}>
              <span>Cara Bermain</span>
            </div>
            <ul style={{ paddingLeft: 18, fontSize: '0.8rem', lineHeight: 1.55, color: 'var(--ink-secondary)' }}>
              <li><strong>Daftar Peserta:</strong> Ketik atau paste daftar nama per baris (mendukung format <code>1. Nama</code> atau <code>Nama</code>).</li>
              <li><strong>Arena, Jarak &amp; Cuaca:</strong> Pilih lintasan (Tokyo, Nakayama, Oi), jarak (Sprint–Long), serta cuaca (Hujan/Salju menguras stamina lebih cepat).</li>
              <li><strong>Stamina Adil:</strong> Semua kuda mulai dengan stamina yang sama (100%). Skill kecepatan/emas/merah memakan stamina — jika kehabisan tenaga, kuda akan masuk status <strong>LELAH</strong>.</li>
              <li><strong>Kamera:</strong> Gunakan tombol <strong>Dari Atas</strong>, <strong>Dari Samping</strong>, atau <strong>Ikuti</strong> kapan saja saat balapan.</li>
            </ul>
          </div>

          {/* Filter Tabs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`preset-btn ${activeTab === t.id ? 'active' : ''}`}
                style={{ padding: '5px 10px', fontSize: '0.74rem' }}
                onClick={() => setActiveTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Skill List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            {filtered.map((s) => (
              <div key={s.id} className="result-row" style={{ padding: '8px 11px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 11, minWidth: 0 }}>
                  <SkillIcon colorType={s.colorType} category={s.category} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>
                      {s.name}{' '}
                      <span style={{ fontWeight: 500, fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                        ({s.jpName})
                      </span>
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--ink-secondary)', marginTop: 2 }}>
                      {s.description}
                    </div>
                  </div>
                </div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    color: 'var(--ink-secondary)',
                    flexShrink: 0
                  }}
                >
                  {s.phase}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div
          className="podium-actions"
          style={{ justifyContent: 'space-between', alignItems: 'center' }}
        >
          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--turf-emerald)' }}>
            Created by Azis Maulana (Yuukaa)
          </div>
          <button type="button" className="btn-secondary" onClick={onClose}>
            Mengerti, Tutup
          </button>
        </div>
      </div>
    </div>
  );
}

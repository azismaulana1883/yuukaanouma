import React, { useEffect, useState } from 'react';
import { ARENAS, DISTANCES, WEATHERS } from '../data/arenas.js';

export default function RaceSetupPanel({
  isOpen,
  raceStatus,
  selectedArenaId,
  onSelectArena,
  selectedDistanceId,
  onSelectDistance,
  selectedWeatherId,
  onSelectWeather,
  durationSec,
  onChangeDuration,
  participants,
  onAddParticipant,
  onBulkAddParticipants,
  onRemoveParticipant,
  onShuffleParticipants,
  onRerollSkills,
  onLoadDemoPreset,
  onClearParticipants,
  onStartRace,
  onUploadAudio,
  audioFileName
}) {
  const [singleName, setSingleName] = useState('');
  const [bulkText, setBulkText] = useState('');
  const [showBulk, setShowBulk] = useState(false);
  const [customTimeText, setCustomTimeText] = useState(String(durationSec));

  useEffect(() => {
    setCustomTimeText(String(durationSec));
  }, [durationSec]);

  const commitCustomDuration = (raw) => {
    const parsed = parseInt(raw, 10);
    if (Number.isNaN(parsed)) {
      setCustomTimeText(String(durationSec));
      return;
    }
    const clamped = Math.max(8, Math.min(600, parsed));
    setCustomTimeText(String(clamped));
    onChangeDuration(clamped);
  };

  const isLocked = raceStatus === 'racing' || raceStatus === 'countdown';
  const presets = [15, 30, 60, 90];

  const handleAddSingle = (e) => {
    e.preventDefault();
    if (!singleName.trim()) return;
    onAddParticipant(singleName.trim());
    setSingleName('');
  };

  const handleApplyBulk = () => {
    if (!bulkText.trim()) return;
    onBulkAddParticipants(bulkText);
    setBulkText('');
    setShowBulk(false);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) onUploadAudio(file);
  };

  return (
    <aside className={`setup-drawer ${isOpen ? '' : 'collapsed'}`}>
      <div className="drawer-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
          <svg
            width="38"
            height="38"
            viewBox="0 0 64 64"
            aria-label="Lambang Uma Musume Horseshoe"
            style={{ flexShrink: 0 }}
          >
            <circle cx="32" cy="32" r="29" fill="#0b3d25" stroke="#ffd43b" strokeWidth="3.5" />
            <path
              d="M19 44 C15 26, 22 15, 32 15 C42 15, 49 26, 45 44"
              fill="none"
              stroke="#ffd43b"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <polygon
              points="32,21 34.8,28 42,28 36,32.5 38.5,39.5 32,35 25.5,39.5 28,32.5 22,28 29.2,28"
              fill="#ffffff"
            />
          </svg>
          <div>
            <div className="brand-title">Yuukaa No Uma</div>
            <div className="brand-subtitle">ゆうかあのうま &bull; Turf Derby</div>
          </div>
        </div>
      </div>

      <div className="drawer-scroll">
        {/* 1. Arena Selector (3 Arenas) */}
        <section className="program-section">
          <div className="section-label">
            <span>1. Pilih Arena (3 Lintasan)</span>
          </div>
          <div className="arena-list">
            {ARENAS.map((arena) => (
              <button
                key={arena.id}
                type="button"
                disabled={isLocked}
                className={`arena-card ${selectedArenaId === arena.id ? 'active' : ''}`}
                onClick={() => onSelectArena(arena.id)}
              >
                <div className="arena-card-top">
                  <span className="arena-name">{arena.name}</span>
                  <span className={`arena-tag ${arena.surface.toLowerCase()}`}>
                    {arena.surface}
                  </span>
                </div>
                <div className="arena-meta">{arena.description}</div>
              </button>
            ))}
          </div>
        </section>

        {/* 1B. Distance & Weather */}
        <section className="program-section">
          <div className="section-label">
            <span>2. Jarak &amp; Cuaca</span>
          </div>
          <div className="preset-row" style={{ marginBottom: 8 }}>
            {DISTANCES.map((d) => (
              <button
                key={d.id}
                type="button"
                disabled={isLocked}
                className={`preset-btn ${selectedDistanceId === d.id ? 'active' : ''}`}
                onClick={() => onSelectDistance(d.id)}
                title={d.description}
              >
                {d.shortLabel}
              </button>
            ))}
          </div>
          <div className="preset-row" style={{ gridTemplateColumns: 'repeat(5, 1fr)', marginBottom: 0 }}>
            <button
              type="button"
              disabled={isLocked}
              className={`preset-btn ${selectedWeatherId === 'random' ? 'active' : ''}`}
              onClick={() => onSelectWeather('random')}
            >
              Acak
            </button>
            {WEATHERS.map((w) => (
              <button
                key={w.id}
                type="button"
                disabled={isLocked}
                className={`preset-btn ${selectedWeatherId === w.id ? 'active' : ''}`}
                onClick={() => onSelectWeather(w.id)}
              >
                {w.id === 'sunny' ? 'Cerah' : w.id === 'cloudy' ? 'Awan' : w.id === 'rainy' ? 'Hujan' : 'Salju'}
              </button>
            ))}
          </div>
        </section>

        {/* 2. Race Duration Timer */}
        <section className="program-section">
          <div className="section-label">
            <span>3. Durasi Balapan</span>
            <span className="badge-count">{durationSec}s</span>
          </div>
          <div className="preset-row">
            {presets.map((sec) => (
              <button
                key={sec}
                type="button"
                disabled={isLocked}
                className={`preset-btn ${durationSec === sec ? 'active' : ''}`}
                onClick={() => onChangeDuration(sec)}
              >
                {sec}s
              </button>
            ))}
          </div>
          <div className="custom-time-row">
            <label htmlFor="custom-sec">Atau kustom (detik):</label>
            <input
              id="custom-sec"
              type="number"
              min={8}
              max={600}
              disabled={isLocked}
              className="time-input"
              value={customTimeText}
              onChange={(e) => {
                const raw = e.target.value;
                setCustomTimeText(raw);
                const parsed = parseInt(raw, 10);
                if (!Number.isNaN(parsed) && parsed >= 8 && parsed <= 600) {
                  onChangeDuration(parsed);
                }
              }}
              onBlur={() => commitCustomDuration(customTimeText)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  commitCustomDuration(customTimeText);
                  e.target.blur();
                }
              }}
            />
          </div>
        </section>

        {/* 3. Participant Registration */}
        <section className="program-section">
          <div className="section-label">
            <span>4. Daftar Nama Peserta</span>
            <span className="badge-count">{participants.length} Kuda</span>
          </div>

          <form className="participant-input-row" onSubmit={handleAddSingle}>
            <input
              type="text"
              className="text-input"
              placeholder="Ketik nama peserta..."
              disabled={isLocked}
              value={singleName}
              onChange={(e) => setSingleName(e.target.value)}
            />
            <button type="submit" className="btn-secondary" disabled={isLocked}>
              + Tambah
            </button>
          </form>

          {showBulk && (
            <div>
              <textarea
                className="bulk-textarea"
                placeholder={"Tempel daftar nama per baris:\n1. Budi\n2. Ani\n\natau:\nBudi\nAni"}
                disabled={isLocked}
                value={bulkText}
                onChange={(e) => setBulkText(e.target.value)}
              />
              <div className="mini-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  disabled={isLocked}
                  onClick={handleApplyBulk}
                >
                  Masukkan Semua
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setShowBulk(false)}
                >
                  Batal
                </button>
              </div>
            </div>
          )}

          <div className="mini-actions">
            <button
              type="button"
              className="btn-secondary"
              disabled={isLocked}
              onClick={() => setShowBulk((v) => !v)}
            >
              Paste Banyak Nama
            </button>
            <button
              type="button"
              className="btn-secondary"
              disabled={isLocked}
              onClick={onShuffleParticipants}
            >
              Acak Gerbang
            </button>
            <button
              type="button"
              className="btn-secondary"
              disabled={isLocked}
              onClick={onRerollSkills}
            >
              Acak Skill Kuda
            </button>
            <button
              type="button"
              className="btn-secondary"
              disabled={isLocked}
              onClick={onLoadDemoPreset}
            >
              Demo 8 Peserta
            </button>
            <button
              type="button"
              className="btn-secondary"
              disabled={isLocked}
              onClick={onClearParticipants}
            >
              Kosongkan
            </button>
          </div>

          <div className="roster-chips">
            {participants.map((p, idx) => (
              <div className="roster-row" key={p.id}>
                <div className="roster-left">
                  <span className="gate-pill" style={{ backgroundColor: p.silkColor }}>
                    {idx + 1}
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div className="roster-name">{p.name}</div>
                    {p.innateProfile && (
                      <div style={{ fontSize: '0.66rem', color: 'var(--ink-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        Turf {p.innateProfile.turfRank} &bull; Dirt {p.innateProfile.dirtRank} &bull; {p.innateProfile.signatureSkill?.name} &bull; {p.innateProfile.greenSkills.map((g) => g.name).join(', ')}
                      </div>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  className="btn-remove"
                  disabled={isLocked}
                  onClick={() => onRemoveParticipant(p.id)}
                  title="Hapus peserta"
                >
                  &times;
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Audio BGM: Umapyoi Densetsu 2021 */}
        <section className="program-section">
          <div className="section-label">
            <span>5. Musik Balap (BGM)</span>
          </div>
          <div className="arena-meta" style={{ marginBottom: 8 }}>
            Lagu: <strong>Umapyoi Densetsu (2021)</strong>
            <br />
            {audioFileName
              ? `Terpilih: ${audioFileName}`
              : 'Membaca /audio/umapyoi-densetsu-2021.mp3 atau pilih file lokal:'}
          </div>
          <label className="btn-secondary" style={{ display: 'inline-block' }}>
            Pilih File MP3/OGG
            <input
              type="file"
              accept="audio/*"
              style={{ display: 'none' }}
              onChange={handleFileChange}
            />
          </label>
        </section>
      </div>

      <div className="drawer-footer">
        <button
          type="button"
          className="btn-gate-start"
          disabled={isLocked || participants.length < 2}
          onClick={onStartRace}
        >
          {isLocked ? 'Balapan Berlangsung...' : 'Mulai Balapan (Gate Open!)'}
        </button>
      </div>
    </aside>
  );
}

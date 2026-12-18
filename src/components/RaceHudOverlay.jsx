import React from 'react';

function formatClock(sec) {
  const s = Math.max(0, sec);
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  const whole = Math.floor(rem);
  const tenths = Math.floor((rem - whole) * 10);
  return `${String(mins).padStart(2, '0')}:${String(whole).padStart(2, '0')}.${tenths}`;
}

export default function RaceHudOverlay({
  arena,
  distance,
  weather,
  raceStatus,
  countdownValue,
  elapsed,
  durationSec,
  cameraMode,
  onChangeCameraMode,
  isDrawerOpen,
  onToggleDrawer,
  onResetRace,
  onOpenAnimeTest,
  isAnimeMode = false,
  onBackToMain,
  onForceRandomSkill,
  onOpenHowToPlay,
  fps = 60,
  totalParticipants,
  leaderboard,
  skillFeed,
  muted,
  onToggleMute,
  volume,
  onChangeVolume
}) {
  return (
    <div className="hud-layer">
      {/* Top Broadcast Bar */}
      <div className="hud-top-bar">
        <div className="hud-left-controls">
          <button
            type="button"
            className={`hud-pill-btn ${isDrawerOpen ? 'active' : ''}`}
            onClick={onToggleDrawer}
          >
            {isDrawerOpen ? 'Tutup Panel' : 'Buka Panel Setup'}
          </button>

          {isAnimeMode ? (
            <>
              <button type="button" className="hud-pill-btn" onClick={onBackToMain}>
                &larr; Kembali ke Kuda 3D
              </button>
              {raceStatus === 'racing' && (
                <button
                  type="button"
                  className="hud-pill-btn"
                  style={{ borderColor: '#c89b3c', color: '#8a6210' }}
                  onClick={onForceRandomSkill}
                >
                  Tes Skill Acak
                </button>
              )}
            </>
          ) : (
            <button
              type="button"
              className="hud-pill-btn"
              style={{ borderColor: '#c89b3c', color: '#8a6210' }}
              onClick={onOpenAnimeTest}
            >
              Lab Cewek Anime
            </button>
          )}

          {(raceStatus === 'racing' || raceStatus === 'finished') && (
            <button type="button" className="hud-pill-btn" onClick={onResetRace}>
              Reset ke Gerbang
            </button>
          )}

          <button
            type="button"
            className="hud-pill-btn"
            onClick={onOpenHowToPlay}
            title="How To Play & Daftar Skill"
          >
            ? How To Play
          </button>
        </div>

        <div className="broadcast-clock-card">
          <div>
            <div className="clock-arena-label">
              {arena.shortName} {distance ? `• ${distance.shortLabel}` : ''}
            </div>
            <div style={{ fontSize: '0.68rem', color: '#c4c9c2' }}>
              Target: {durationSec}s &bull; {weather ? `${weather.label} (${weather.condition})` : arena.direction}
            </div>
          </div>
          <div className="clock-timer-value">{formatClock(elapsed)}</div>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              fontWeight: 700,
              padding: '3px 7px',
              borderRadius: 4,
              background: fps >= 50 ? '#0f5132' : fps >= 30 ? '#9c6f16' : '#a61e4d',
              color: '#ffffff'
            }}
            title="Frame rate real-time"
          >
            {fps} FPS
          </div>
        </div>

        <div className="hud-right-group">
          <div className="camera-switcher" role="group" aria-label="Pilihan Kamera">
            <button
              type="button"
              className={`cam-btn ${cameraMode === 'top' ? 'active' : ''}`}
              onClick={() => onChangeCameraMode('top')}
            >
              Dari Atas
            </button>
            <button
              type="button"
              className={`cam-btn ${cameraMode === 'side' ? 'active' : ''}`}
              onClick={() => onChangeCameraMode('side')}
            >
              Dari Samping
            </button>
            <button
              type="button"
              className={`cam-btn ${cameraMode === 'chase' ? 'active' : ''}`}
              onClick={() => onChangeCameraMode('chase')}
            >
              Ikuti
            </button>
            <button
              type="button"
              className={`cam-btn ${cameraMode === 'free' ? 'active' : ''}`}
              onClick={() => onChangeCameraMode('free')}
            >
              Bebas
            </button>
          </div>

          <div className="audio-bar">
            <button
              type="button"
              className="btn-secondary"
              style={{ padding: '2px 7px' }}
              onClick={onToggleMute}
            >
              {muted ? 'Unmute' : 'Mute'}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => onChangeVolume(Number(e.target.value))}
              style={{ width: 68 }}
              title="Volume BGM & SFX"
            />
          </div>
        </div>
      </div>

      {/* Countdown Banner */}
      {raceStatus === 'countdown' && (
        <div className="countdown-center">
          {countdownValue > 0 ? countdownValue : 'GATE OPEN!'}
        </div>
      )}

      {/* Final 100m Tension Indicator */}
      {raceStatus === 'racing' && leaderboard[0]?.progress >= 0.85 && (
        <div
          style={{
            alignSelf: 'center',
            background: 'rgba(217, 56, 30, 0.94)',
            color: '#ffffff',
            border: '2px solid #ffd43b',
            borderRadius: 6,
            padding: '5px 16px',
            fontFamily: 'var(--font-display)',
            fontSize: '1.15rem',
            fontWeight: 800,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            boxShadow: '0 4px 16px rgba(217, 56, 30, 0.45)'
          }}
        >
          FINAL 100M! PHOTO FINISH!
        </div>
      )}

      {/* Bottom Live Leaderboard & Skill Feed */}
      <div className="hud-bottom-row">
        <div className="leaderboard-strip">
          <div className="leaderboard-title">
            <span>Posisi Live</span>
            <span>{totalParticipants ?? leaderboard.length} Peserta</span>
          </div>
          <div className="leaderboard-items">
            {leaderboard.slice(0, 8).map((r, idx) => (
              <div key={r.id} className={`lb-row ${idx === 0 ? 'top1' : ''}`}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
                  <span className="lb-pos">{idx + 1}.</span>
                  <span
                    className="gate-pill"
                    style={{
                      backgroundColor: r.silkColor,
                      width: 18,
                      height: 18,
                      fontSize: '0.65rem'
                    }}
                  >
                    {r.gate}
                  </span>
                  <span className="roster-name">{r.name}</span>
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem' }}>
                  {r.finished ? 'FIN' : `${Math.round(r.progress * 100)}%`}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="skill-feed">
          {skillFeed.map((item) => (
            <div key={item.uid} className={`skill-toast ${item.colorType || item.tier}`}>
              <strong>{item.racerName}</strong> mengaktifkan{' '}
              <span style={{ color: '#ffd43b', fontWeight: 700 }}>{item.skillName}</span>
              {item.colorType === 'red' ? ' (Debuff Lawan!)' : '!'}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

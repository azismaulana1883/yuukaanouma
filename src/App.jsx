import React, { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ARENAS, COAT_PALETTES, DISTANCES, SILK_COLORS, WEATHERS } from './data/arenas.js';
import { generateRandomInnateProfile } from './data/umaSkills.js';
import {
  buildTrackCurve,
  createRacersState,
  updateHorseTransform
} from './engine/raceSimulation.js';
import { audioManager } from './engine/audioManager.js';
import RaceSetupPanel from './components/RaceSetupPanel.jsx';
import RaceViewport3D from './components/RaceViewport3D.jsx';
import RaceHudOverlay from './components/RaceHudOverlay.jsx';
import PodiumModal from './components/PodiumModal.jsx';
import HowToPlayModal from './components/HowToPlayModal.jsx';

const AnimeTestPage = lazy(() => import('./pages/AnimeTestPage.jsx'));

const DEMO_NAMES = [
  'Special Week',
  'Silence Suzuka',
  'Tokai Teio',
  'Gold Ship',
  'Vodka',
  'Daiwa Scarlet',
  'Mejiro McQueen',
  'Oguri Cap'
];

let nextParticipantUid = 1;
function makeParticipant(name, idx) {
  return {
    id: `p-${nextParticipantUid++}`,
    name,
    coat: COAT_PALETTES[idx % COAT_PALETTES.length],
    silkColor: SILK_COLORS[idx % SILK_COLORS.length],
    innateProfile: generateRandomInnateProfile()
  };
}

export default function App() {
  const [activePage, setActivePage] = useState('main'); // 'main' | 'anime-test'
  const [selectedArenaId, setSelectedArenaId] = useState('tokyo');
  const [selectedDistanceId, setSelectedDistanceId] = useState('medium');
  const [selectedWeatherId, setSelectedWeatherId] = useState('random');
  const [resolvedWeather, setResolvedWeather] = useState(() => WEATHERS[0]);
  const [durationSec, setDurationSec] = useState(30);
  const [participants, setParticipants] = useState(() =>
    DEMO_NAMES.map((name, idx) => makeParticipant(name, idx))
  );

  const [isDrawerOpen, setIsDrawerOpen] = useState(true);
  const [cameraMode, setCameraMode] = useState('side'); // 'top' | 'side' | 'chase' | 'free'
  const [raceStatus, setRaceStatus] = useState('idle'); // 'idle' | 'countdown' | 'racing' | 'finished'
  const [countdownValue, setCountdownValue] = useState(3);
  const [elapsed, setElapsed] = useState(0);
  const [leaderboard, setLeaderboard] = useState([]);
  const [skillFeed, setSkillFeed] = useState([]);
  const [podiumResults, setPodiumResults] = useState(null);
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [fps, setFps] = useState(60);

  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.55);
  const [audioFileName, setAudioFileName] = useState('');

  const arena = useMemo(
    () => ARENAS.find((a) => a.id === selectedArenaId) || ARENAS[0],
    [selectedArenaId]
  );
  const distance = useMemo(
    () => DISTANCES.find((d) => d.id === selectedDistanceId) || DISTANCES[2],
    [selectedDistanceId]
  );
  const activeWeather = useMemo(() => {
    if (selectedWeatherId === 'random') return resolvedWeather;
    return WEATHERS.find((w) => w.id === selectedWeatherId) || WEATHERS[0];
  }, [selectedWeatherId, resolvedWeather]);
  const curve = useMemo(() => buildTrackCurve(arena), [arena]);

  const racersRef = useRef([]);
  const elapsedRef = useRef(0);
  const skillUidRef = useRef(1);

  // Initialize / reset horses at the starting gate whenever participants, arena, or duration change while idle
  const resetToGate = useCallback(
    (customList, overrideWeather) => {
      const list = customList || participants;
      const w = overrideWeather || activeWeather;
      const initialRacers = createRacersState(list, arena, durationSec, distance, w);
      initialRacers.forEach((r) => updateHorseTransform(r, curve, arena, 0));
      racersRef.current = initialRacers;
      elapsedRef.current = 0;
      setElapsed(0);
      setLeaderboard(initialRacers);
      setSkillFeed([]);
      setPodiumResults(null);
      setRaceStatus('idle');
      audioManager.stopBgm();
    },
    [participants, arena, curve, durationSec, distance, activeWeather]
  );

  useEffect(() => {
    if (raceStatus === 'idle') {
      resetToGate();
    }
  }, [participants, arena, durationSec, raceStatus, resetToGate]);

  // Countdown timer effect
  useEffect(() => {
    if (raceStatus !== 'countdown') return;

    if (countdownValue <= 0) {
      audioManager.playGateBell();
      audioManager.playBgm();
      setRaceStatus('racing');
      return;
    }

    const timer = setTimeout(() => {
      setCountdownValue((v) => v - 1);
    }, 850);

    return () => clearTimeout(timer);
  }, [raceStatus, countdownValue]);

  const handleStartRace = () => {
    if (participants.length < 2) return;
    audioManager.ensureContext();
    let nextWeather = activeWeather;
    if (selectedWeatherId === 'random') {
      nextWeather = WEATHERS[Math.floor(Math.random() * WEATHERS.length)];
      setResolvedWeather(nextWeather);
    }
    resetToGate(null, nextWeather);
    setIsDrawerOpen(false);
    setCountdownValue(3);
    setRaceStatus('countdown');
  };

  const handleSkillTrigger = useCallback((racer, skill) => {
    audioManager.playSkillChime(skill.tier === 'gold');
    const uid = skillUidRef.current++;
    setSkillFeed((prev) => [
      {
        uid,
        racerName: racer.name,
        skillName: skill.name,
        colorType: skill.colorType,
        tier: skill.tier
      },
      ...prev.slice(0, 4)
    ]);
  }, []);

  const handleTelemetryTick = useCallback((time, sortedRacers) => {
    setElapsed(time);
    setLeaderboard([...sortedRacers]);
  }, []);

  const handleRaceFinish = useCallback((sortedRacers) => {
    setRaceStatus('finished');
    if (sortedRacers[0]?.finishTime != null) {
      setElapsed(sortedRacers[0].finishTime);
    }
    setLeaderboard([...sortedRacers]);
    setPodiumResults([...sortedRacers]);
    audioManager.playFinishFanfare();
    audioManager.stopBgm();
  }, []);

  // Participant management handlers
  const handleAddParticipant = (name) => {
    setParticipants((prev) => [...prev, makeParticipant(name, prev.length)]);
  };

  const handleBulkAddParticipants = (rawText) => {
    const names = rawText
      .split(/\r?\n/)
      .map((line) => line.replace(/^\s*(?:\d+[.)]\s*|[-•*]\s*)/, '').trim())
      .filter(Boolean);
    if (names.length === 0) return;
    setParticipants((prev) => [
      ...prev,
      ...names.map((n, i) => makeParticipant(n, prev.length + i))
    ]);
  };

  const handleRemoveParticipant = (id) => {
    setParticipants((prev) => prev.filter((p) => p.id !== id));
  };

  const handleShuffleParticipants = () => {
    setParticipants((prev) => {
      const copy = [...prev];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    });
  };

  const handleRerollSkills = () => {
    setParticipants((prev) =>
      prev.map((p) => ({ ...p, innateProfile: generateRandomInnateProfile() }))
    );
  };

  const handleLoadDemoPreset = () => {
    setParticipants(DEMO_NAMES.map((name, idx) => makeParticipant(name, idx)));
  };

  const handleClearParticipants = () => {
    setParticipants([]);
  };

  const handleUploadAudio = (file) => {
    const name = audioManager.setCustomAudioFile(file);
    setAudioFileName(name);
  };

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    audioManager.setMuted(next);
  };

  const handleChangeVolume = (val) => {
    setVolume(val);
    audioManager.setVolume(val);
  };

  const handleRemoveWinnerAndNext = () => {
    if (!podiumResults || podiumResults.length === 0) return;
    const winnerId = podiumResults[0].id;
    const filtered = participants.filter((p) => p.id !== winnerId);
    setParticipants(filtered);
    setPodiumResults(null);
    setRaceStatus('idle');
    setIsDrawerOpen(true);
  };

  if (activePage === 'anime-test') {
    return (
      <Suspense fallback={<div className="app-shell" style={{ alignItems: 'center', justifyContent: 'center' }}>Memuat Lab Cewek Anime...</div>}>
        <AnimeTestPage onBackToMain={() => setActivePage('main')} />
      </Suspense>
    );
  }

  return (
    <div className="app-shell">
      <RaceSetupPanel
        isOpen={isDrawerOpen}
        raceStatus={raceStatus}
        selectedArenaId={selectedArenaId}
        onSelectArena={setSelectedArenaId}
        selectedDistanceId={selectedDistanceId}
        onSelectDistance={setSelectedDistanceId}
        selectedWeatherId={selectedWeatherId}
        onSelectWeather={setSelectedWeatherId}
        durationSec={durationSec}
        onChangeDuration={setDurationSec}
        participants={participants}
        onAddParticipant={handleAddParticipant}
        onBulkAddParticipants={handleBulkAddParticipants}
        onRemoveParticipant={handleRemoveParticipant}
        onShuffleParticipants={handleShuffleParticipants}
        onRerollSkills={handleRerollSkills}
        onLoadDemoPreset={handleLoadDemoPreset}
        onClearParticipants={handleClearParticipants}
        onStartRace={handleStartRace}
        onUploadAudio={handleUploadAudio}
        audioFileName={audioFileName}
      />

      <main className="viewport-stage">
        <RaceViewport3D
          arena={arena}
          curve={curve}
          racersRef={racersRef}
          raceStatus={raceStatus}
          cameraMode={cameraMode}
          distance={distance}
          weather={activeWeather}
          elapsedRef={elapsedRef}
          onSkillTrigger={handleSkillTrigger}
          onTelemetryTick={handleTelemetryTick}
          onFpsUpdate={setFps}
          onRaceFinish={handleRaceFinish}
        />

        <RaceHudOverlay
          arena={arena}
          distance={distance}
          weather={activeWeather}
          raceStatus={raceStatus}
          countdownValue={countdownValue}
          elapsed={elapsed}
          durationSec={durationSec}
          cameraMode={cameraMode}
          onChangeCameraMode={setCameraMode}
          isDrawerOpen={isDrawerOpen}
          onToggleDrawer={() => setIsDrawerOpen((v) => !v)}
          onResetRace={() => resetToGate()}
          onOpenAnimeTest={() => {
            audioManager.stopBgm();
            setActivePage('anime-test');
          }}
          onOpenHowToPlay={() => setShowHowToPlay(true)}
          fps={fps}
          totalParticipants={participants.length}
          leaderboard={leaderboard}
          skillFeed={skillFeed}
          muted={muted}
          onToggleMute={handleToggleMute}
          volume={volume}
          onChangeVolume={handleChangeVolume}
        />
      </main>

      <PodiumModal
        results={podiumResults}
        arena={arena}
        onClose={() => setPodiumResults(null)}
        onRaceAgain={handleStartRace}
        onRemoveWinnerAndNext={handleRemoveWinnerAndNext}
      />

      <HowToPlayModal isOpen={showHowToPlay} onClose={() => setShowHowToPlay(false)} />
    </div>
  );
}

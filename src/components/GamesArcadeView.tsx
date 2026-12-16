import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react';
import {
  Anchor,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Compass,
  Crown,
  Flame,
  Gem,
  Grid2x2,
  KeyRound,
  Map,
  RotateCcw,
  Ship,
  Trophy,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { ASSETS, UI_COPY } from '../data/translations';
import {
  playMatchChime,
  playTargetHit,
  playTileTick,
  playVictoryFanfare,
  setGameAudioMuted,
} from '../utils/waterAudio';
import type { Language, MiniGameId } from '../types';
import { BackBar } from './BackBar';

interface GamesArcadeViewProps {
  language: Language;
  activeGame: MiniGameId;
  onSelectGame: (game: MiniGameId) => void;
  onBack: () => void;
}

/* ========================================================================== */
/* 1. MEMORY MATCH (4x4 — 8 Pairs)                                            */
/* ========================================================================== */
const MEMORY_ICONS = [
  { key: 'compass', Icon: Compass },
  { key: 'anchor', Icon: Anchor },
  { key: 'crown', Icon: Crown },
  { key: 'key', Icon: KeyRound },
  { key: 'ship', Icon: Ship },
  { key: 'gem', Icon: Gem },
  { key: 'map', Icon: Map },
  { key: 'flame', Icon: Flame },
] as const;

interface MemoryCard {
  uid: number;
  key: string;
}

function createShuffledDeck(): MemoryCard[] {
  const deck: MemoryCard[] = [];
  let uid = 0;
  for (const item of MEMORY_ICONS) {
    deck.push({ uid: uid++, key: item.key });
    deck.push({ uid: uid++, key: item.key });
  }
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = deck[i];
    deck[i] = deck[j];
    deck[j] = tmp;
  }
  return deck;
}

function readStoredNumber(key: string): number {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? Number(raw) : 0;
    return Number.isFinite(parsed) ? parsed : 0;
  } catch {
    return 0;
  }
}

function MemoryMatchGame({ language }: { language: Language }) {
  const t = UI_COPY[language].games;
  const [deck, setDeck] = useState<MemoryCard[]>(() => createShuffledDeck());
  const [flippedUids, setFlippedUids] = useState<number[]>([]);
  const [matchedKeys, setMatchedKeys] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [started, setStarted] = useState(false);
  const [locked, setLocked] = useState(false);
  const [bestMoves, setBestMoves] = useState<number>(() =>
    readStoredNumber('mitrox_game_memory_best')
  );
  const flipTimerRef = useRef<number | null>(null);

  const isWon = matchedKeys.length === MEMORY_ICONS.length;

  useEffect(() => {
    if (!started || isWon) return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [started, isWon]);

  useEffect(() => {
    return () => {
      if (flipTimerRef.current !== null) window.clearTimeout(flipTimerRef.current);
    };
  }, []);

  const handleRestart = () => {
    if (flipTimerRef.current !== null) window.clearTimeout(flipTimerRef.current);
    setDeck(createShuffledDeck());
    setFlippedUids([]);
    setMatchedKeys([]);
    setMoves(0);
    setSeconds(0);
    setStarted(false);
    setLocked(false);
  };

  const handleCardClick = (card: MemoryCard) => {
    if (locked || isWon) return;
    if (flippedUids.includes(card.uid) || matchedKeys.includes(card.key)) return;

    if (!started) setStarted(true);
    playTileTick();

    const nextFlipped = [...flippedUids, card.uid];
    setFlippedUids(nextFlipped);

    if (nextFlipped.length === 2) {
      const nextMoves = moves + 1;
      setMoves(nextMoves);
      const first = deck.find((c) => c.uid === nextFlipped[0]);
      if (first && first.key === card.key) {
        const nextMatched = [...matchedKeys, card.key];
        setMatchedKeys(nextMatched);
        setFlippedUids([]);
        if (nextMatched.length === MEMORY_ICONS.length) {
          playVictoryFanfare();
          if (bestMoves === 0 || nextMoves < bestMoves) {
            setBestMoves(nextMoves);
            try {
              localStorage.setItem('mitrox_game_memory_best', String(nextMoves));
            } catch {
              // ignore storage quota errors
            }
          }
        } else {
          playMatchChime();
        }
      } else {
        setLocked(true);
        flipTimerRef.current = window.setTimeout(() => {
          setFlippedUids([]);
          setLocked(false);
        }, 620);
      }
    }
  };

  const formatClock = (s: number) => {
    const mins = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  return (
    <div className="water-droplet-glass mx-auto max-w-[540px] rounded-3xl p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-[#F7E8C4]">{t.memory.title}</h2>
          <p className="mt-1 text-xs text-[#E5E7EB]/85">{t.memory.desc}</p>
        </div>
        <button
          type="button"
          onClick={handleRestart}
          className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl border border-[#E6D2A2]/45 bg-[#060C18]/75 px-3.5 py-2 text-xs font-semibold text-[#F7E8C4] whitespace-nowrap hover:border-[#F7E8C4]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.newGame}</span>
        </button>
      </div>

      {/* HUD */}
      <div className="mt-4 flex flex-wrap items-center gap-5 border-y border-[#E6D2A2]/25 py-3 text-xs">
        <div>
          <span className="text-[#C5A869]">{t.moves}: </span>
          <span className="font-mono-num font-bold text-[#F7E8C4]">{moves}</span>
        </div>
        <div>
          <span className="text-[#C5A869]">{t.time}: </span>
          <span className="font-mono-num font-bold text-[#F7E8C4]">{formatClock(seconds)}</span>
        </div>
        <div>
          <span className="text-[#C5A869]">{t.best}: </span>
          <span className="font-mono-num font-bold text-[#F7E8C4]">
            {bestMoves > 0 ? bestMoves : '—'}
          </span>
        </div>
      </div>

      {/* 4x4 Grid */}
      <div className="mt-5 grid grid-cols-4 gap-2.5 sm:gap-3">
        {deck.map((card) => {
          const isMatched = matchedKeys.includes(card.key);
          const isRevealed = isMatched || flippedUids.includes(card.uid);
          const meta = MEMORY_ICONS.find((m) => m.key === card.key);
          const Icon = meta ? meta.Icon : Compass;

          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleCardClick(card)}
              disabled={isRevealed || locked}
              aria-label={isRevealed ? card.key : 'Hidden card'}
              className={`flex aspect-square min-h-[60px] cursor-pointer items-center justify-center rounded-2xl border transition-all duration-200 ${
                isMatched
                  ? 'border-[#F7E8C4] bg-[#C5A869]/32 text-[#FFF7E2] shadow-[0_0_18px_rgba(214,194,150,0.3)]'
                  : isRevealed
                    ? 'border-[#E6D2A2] bg-[#121F38] text-[#F7E8C4]'
                    : 'border-[#E6D2A2]/35 bg-[#060C18]/80 text-[#C5A869]/40 hover:border-[#E6D2A2]/75 hover:bg-[#0D172B]/85'
              }`}
            >
              {isRevealed ? (
                <Icon className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true" />
              ) : (
                <span className="h-2.5 w-2.5 rotate-45 border border-[#C5A869]/65" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>

      {isWon && (
        <div className="mt-5 flex flex-col items-center justify-between gap-3 rounded-2xl border border-[#E6D2A2]/65 bg-[#0A1324]/88 p-4 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-3">
            <Trophy className="h-6 w-6 shrink-0 text-[#E6D2A2]" aria-hidden="true" />
            <div>
              <p className="font-display text-sm font-bold text-[#F7E8C4]">{t.memory.winTitle}</p>
              <p className="text-xs text-[#E5E7EB]/85">{t.memory.winCopy}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleRestart}
            className="btn-antique-gold cursor-pointer rounded-xl px-4 py-2 font-display text-xs font-bold tracking-wider whitespace-nowrap"
          >
            {t.playAgain}
          </button>
        </div>
      )}
    </div>
  );
}

/* ========================================================================== */
/* 2. 2048 (Keyboard + Mobile Touch Swipe + D-Pad)                            */
/* ========================================================================== */
type Board2048 = number[][];

function createEmptyBoard(): Board2048 {
  return Array.from({ length: 4 }, () => [0, 0, 0, 0]);
}

function addRandomTile(board: Board2048): Board2048 {
  const empty: [number, number][] = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (board[r][c] === 0) empty.push([r, c]);
    }
  }
  if (empty.length === 0) return board;
  const [r, c] = empty[Math.floor(Math.random() * empty.length)];
  const next = board.map((row) => [...row]);
  next[r][c] = Math.random() < 0.9 ? 2 : 4;
  return next;
}

function initBoard2048(): Board2048 {
  return addRandomTile(addRandomTile(createEmptyBoard()));
}

function rotateCW(board: Board2048): Board2048 {
  const next = createEmptyBoard();
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      next[c][3 - r] = board[r][c];
    }
  }
  return next;
}

function slideLeft(board: Board2048): { board: Board2048; gained: number; moved: boolean } {
  let gained = 0;
  let moved = false;
  const next = board.map((row) => {
    const compact = row.filter((v) => v !== 0);
    const merged: number[] = [];
    for (let i = 0; i < compact.length; i++) {
      if (i + 1 < compact.length && compact[i] === compact[i + 1]) {
        const val = compact[i] * 2;
        merged.push(val);
        gained += val;
        i++;
      } else {
        merged.push(compact[i]);
      }
    }
    while (merged.length < 4) merged.push(0);
    if (merged.some((v, idx) => v !== row[idx])) moved = true;
    return merged;
  });
  return { board: next, gained, moved };
}

function moveBoard(
  board: Board2048,
  dir: 'left' | 'right' | 'up' | 'down'
): { board: Board2048; gained: number; moved: boolean } {
  let rotations = 0;
  if (dir === 'up') rotations = 3;
  else if (dir === 'right') rotations = 2;
  else if (dir === 'down') rotations = 1;

  let working = board;
  for (let i = 0; i < rotations; i++) working = rotateCW(working);
  const res = slideLeft(working);
  let restored = res.board;
  for (let i = 0; i < (4 - rotations) % 4; i++) restored = rotateCW(restored);
  return { board: restored, gained: res.gained, moved: res.moved };
}

function hasMovesLeft(board: Board2048): boolean {
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (board[r][c] === 0) return true;
      if (r < 3 && board[r][c] === board[r + 1][c]) return true;
      if (c < 3 && board[r][c] === board[r][c + 1]) return true;
    }
  }
  return false;
}

function tileClasses(value: number): string {
  switch (value) {
    case 0:
      return 'bg-[#050A14]/75 border-[#E6D2A2]/18 text-transparent';
    case 2:
      return 'bg-[#17243D] border-[#E6D2A2]/35 text-[#F1F3F6]';
    case 4:
      return 'bg-[#213352] border-[#E6D2A2]/48 text-[#F7E8C4]';
    case 8:
      return 'bg-[#6F4E1E] border-[#E6D2A2]/60 text-[#FFF8E6]';
    case 16:
      return 'bg-[#8A6122] border-[#E6D2A2]/70 text-[#FFF8E6]';
    case 32:
      return 'bg-[#A47224] border-[#F0DCA8]/75 text-[#FFF8E6]';
    case 64:
      return 'bg-[#BA8224] border-[#F7E8C4]/80 text-[#0B0F18]';
    case 128:
      return 'bg-[#CFA044] border-[#F7E8C4]/85 text-[#0B0F18]';
    case 256:
      return 'bg-[#D9B05B] border-[#FFF3D1] text-[#0B0F18]';
    case 512:
      return 'bg-[#E2C073] border-[#FFF3D1] text-[#0B0F18]';
    case 1024:
      return 'bg-[#EBD08D] border-[#FFF9E6] text-[#0B0F18]';
    default:
      return 'bg-[#F5E0A6] border-[#FFFFFF] text-[#0B0F18] shadow-[0_0_24px_rgba(245,224,166,0.75)]';
  }
}

function Game2048({ language }: { language: Language }) {
  const t = UI_COPY[language].games;
  const [board, setBoard] = useState<Board2048>(() => initBoard2048());
  const [score, setScore] = useState(0);
  const [best, setBest] = useState<number>(() => readStoredNumber('mitrox_game_2048_best'));
  const [wonDismissed, setWonDismissed] = useState(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const has2048 = board.some((row) => row.some((v) => v >= 2048));
  const gameOver = !hasMovesLeft(board);
  const showWinOverlay = has2048 && !wonDismissed;

  const boardRef = useRef(board);
  boardRef.current = board;

  useEffect(() => {
    if (score > best) {
      setBest(score);
      try {
        localStorage.setItem('mitrox_game_2048_best', String(score));
      } catch {
        // ignore storage errors
      }
    }
  }, [score, best]);

  const applyMove = useCallback(
    (dir: 'left' | 'right' | 'up' | 'down') => {
      if (gameOver || showWinOverlay) return;
      const res = moveBoard(boardRef.current, dir);
      if (!res.moved) return;
      const spawned = addRandomTile(res.board);
      boardRef.current = spawned;
      setBoard(spawned);
      if (res.gained > 0) {
        playMatchChime();
        setScore((prevScore) => prevScore + res.gained);
      } else {
        playTileTick();
      }
    },
    [gameOver, showWinOverlay]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return;
      }
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        applyMove('left');
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        applyMove('right');
      } else if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        applyMove('up');
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        applyMove('down');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [applyMove]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (touch) touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    const touch = e.changedTouches[0];
    touchStartRef.current = null;
    if (!start || !touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 28) return;
    if (Math.abs(dx) > Math.abs(dy)) {
      applyMove(dx > 0 ? 'right' : 'left');
    } else {
      applyMove(dy > 0 ? 'down' : 'up');
    }
  };

  const handleRestart = () => {
    setBoard(initBoard2048());
    setScore(0);
    setWonDismissed(false);
  };

  return (
    <div className="water-droplet-glass mx-auto max-w-[500px] rounded-3xl p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-[#F7E8C4]">{t.g2048.title}</h2>
          <p className="mt-1 text-xs text-[#E5E7EB]/85">{t.g2048.desc}</p>
        </div>
        <button
          type="button"
          onClick={handleRestart}
          className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl border border-[#E6D2A2]/45 bg-[#060C18]/75 px-3.5 py-2 text-xs font-semibold text-[#F7E8C4] whitespace-nowrap hover:border-[#F7E8C4]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.newGame}</span>
        </button>
      </div>

      {/* HUD */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-y border-[#E6D2A2]/25 py-3 text-xs">
        <div className="flex items-center gap-5">
          <div>
            <span className="text-[#C5A869]">{t.score}: </span>
            <span className="font-mono-num text-sm font-bold text-[#F7E8C4]">{score}</span>
          </div>
          <div>
            <span className="text-[#C5A869]">{t.best}: </span>
            <span className="font-mono-num text-sm font-bold text-[#F7E8C4]">{best}</span>
          </div>
        </div>
        <span className="text-[11px] text-[#E5E7EB]/70">{t.g2048.hint}</span>
      </div>

      {/* Board */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative mt-5 select-none touch-none rounded-2xl border border-[#E6D2A2]/35 bg-[#040811]/88 p-2.5 sm:p-3"
      >
        <div className="grid grid-cols-4 gap-2 sm:gap-2.5">
          {board.flatMap((row, r) =>
            row.map((val, c) => (
              <div
                key={`${r}-${c}`}
                className={`flex aspect-square items-center justify-center rounded-xl border font-mono-num font-bold transition-colors duration-150 ${tileClasses(
                  val
                )} ${val >= 1024 ? 'text-lg sm:text-xl' : val >= 128 ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'}`}
              >
                {val > 0 ? val : ''}
              </div>
            ))
          )}
        </div>

        {(showWinOverlay || gameOver) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-[#050A14]/86 p-6 text-center backdrop-blur-sm">
            <h3 className="font-display text-2xl font-bold text-[#F7E8C4]">
              {showWinOverlay ? t.g2048.winTitle : t.g2048.overTitle}
            </h3>
            <p className="font-mono-num mt-2 text-lg font-bold text-[#E6D2A2]">
              {t.score}: {score}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              {showWinOverlay && (
                <button
                  type="button"
                  onClick={() => setWonDismissed(true)}
                  className="cursor-pointer rounded-xl border border-[#E6D2A2]/60 bg-[#0D172B] px-4 py-2.5 font-display text-xs font-bold tracking-wider text-[#F7E8C4]"
                >
                  {t.g2048.keepPlaying}
                </button>
              )}
              <button
                type="button"
                onClick={handleRestart}
                className="btn-antique-gold cursor-pointer rounded-xl px-5 py-2.5 font-display text-xs font-bold tracking-wider"
              >
                {t.playAgain}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Compact mobile directional pad */}
      <div className="mt-4 flex flex-col items-center gap-1.5 sm:hidden">
        <button
          type="button"
          onClick={() => applyMove('up')}
          aria-label="Up"
          className="flex h-11 w-14 cursor-pointer items-center justify-center rounded-xl border border-[#E6D2A2]/45 bg-[#060C18]/80 text-[#F7E8C4]"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => applyMove('left')}
            aria-label="Left"
            className="flex h-11 w-14 cursor-pointer items-center justify-center rounded-xl border border-[#E6D2A2]/45 bg-[#060C18]/80 text-[#F7E8C4]"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => applyMove('down')}
            aria-label="Down"
            className="flex h-11 w-14 cursor-pointer items-center justify-center rounded-xl border border-[#E6D2A2]/45 bg-[#060C18]/80 text-[#F7E8C4]"
          >
            <ArrowDown className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => applyMove('right')}
            aria-label="Right"
            className="flex h-11 w-14 cursor-pointer items-center justify-center rounded-xl border border-[#E6D2A2]/45 bg-[#060C18]/80 text-[#F7E8C4]"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ========================================================================== */
/* 3. REFLEX TAP (30s High-Speed Target Arena)                                */
/* ========================================================================== */
function ReflexTapGame({ language }: { language: Language }) {
  const t = UI_COPY[language].games;
  const [phase, setPhase] = useState<'idle' | 'playing' | 'done'>('idle');
  const [timeLeft, setTimeLeft] = useState(30);
  const [score, setScore] = useState(0);
  const [hits, setHits] = useState(0);
  const [misses, setMisses] = useState(0);
  const [combo, setCombo] = useState(0);
  const [reactions, setReactions] = useState<number[]>([]);
  const [target, setTarget] = useState<{ x: number; y: number; id: number }>({
    x: 50,
    y: 50,
    id: 0,
  });
  const [best, setBest] = useState<number>(() => readStoredNumber('mitrox_game_reflex_best'));
  const spawnedAtRef = useRef<number>(0);

  const spawnTarget = useCallback(() => {
    const x = 12 + Math.random() * 76;
    const y = 14 + Math.random() * 72;
    spawnedAtRef.current = performance.now();
    setTarget((prev) => ({ x, y, id: prev.id + 1 }));
  }, []);

  useEffect(() => {
    if (phase !== 'playing') return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setPhase('done');
          playVictoryFanfare();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  useEffect(() => {
    if (phase === 'done' && score > best) {
      setBest(score);
      try {
        localStorage.setItem('mitrox_game_reflex_best', String(score));
      } catch {
        // ignore storage errors
      }
    }
  }, [phase, score, best]);

  const handleStart = () => {
    setScore(0);
    setHits(0);
    setMisses(0);
    setCombo(0);
    setReactions([]);
    setTimeLeft(30);
    setPhase('playing');
    spawnTarget();
  };

  const handleHit = () => {
    if (phase !== 'playing') return;
    const rt = Math.max(80, Math.round(performance.now() - spawnedAtRef.current));
    const nextCombo = combo + 1;
    const speedBonus = rt < 450 ? 10 : rt < 700 ? 5 : 0;
    const points = 10 + Math.min(nextCombo, 6) * 4 + speedBonus;
    setScore((s) => s + points);
    setHits((h) => h + 1);
    setCombo(nextCombo);
    setReactions((prev) => [...prev, rt]);
    playTargetHit(nextCombo);
    spawnTarget();
  };

  const handleMiss = () => {
    if (phase !== 'playing') return;
    setMisses((m) => m + 1);
    setCombo(0);
  };

  const totalClicks = hits + misses;
  const accuracy = totalClicks > 0 ? Math.round((hits / totalClicks) * 100) : 100;
  const avgReaction =
    reactions.length > 0
      ? Math.round(reactions.reduce((a, b) => a + b, 0) / reactions.length)
      : 0;

  return (
    <div className="water-droplet-glass mx-auto max-w-[680px] rounded-3xl p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-[#F7E8C4]">{t.reflex.title}</h2>
          <p className="mt-1 text-xs text-[#E5E7EB]/85">{t.reflex.desc}</p>
        </div>
        {phase !== 'idle' && (
          <button
            type="button"
            onClick={handleStart}
            className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl border border-[#E6D2A2]/45 bg-[#060C18]/75 px-3.5 py-2 text-xs font-semibold text-[#F7E8C4] whitespace-nowrap hover:border-[#F7E8C4]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.newGame}</span>
          </button>
        )}
      </div>

      {/* HUD */}
      <div className="mt-4 flex flex-wrap items-center gap-5 border-y border-[#E6D2A2]/25 py-3 text-xs">
        <div>
          <span className="text-[#C5A869]">{t.time}: </span>
          <span className="font-mono-num text-sm font-bold text-[#F7E8C4]">{timeLeft}s</span>
        </div>
        <div>
          <span className="text-[#C5A869]">{t.score}: </span>
          <span className="font-mono-num text-sm font-bold text-[#F7E8C4]">{score}</span>
        </div>
        <div>
          <span className="text-[#C5A869]">{t.combo}: </span>
          <span className="font-mono-num text-sm font-bold text-[#E6D2A2]">×{combo}</span>
        </div>
        <div>
          <span className="text-[#C5A869]">{t.best}: </span>
          <span className="font-mono-num text-sm font-bold text-[#F7E8C4]">{best}</span>
        </div>
      </div>

      {/* Arena */}
      <div
        onClick={handleMiss}
        className="relative mt-5 h-[320px] w-full select-none overflow-hidden rounded-2xl border border-[#E6D2A2]/35 bg-[#040811]/88 sm:h-[380px]"
      >
        {phase === 'idle' && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex h-full flex-col items-center justify-center p-6 text-center"
          >
            <Zap className="h-11 w-11 text-[#E6D2A2]" aria-hidden="true" />
            <p className="mt-3 max-w-sm text-sm text-[#E5E7EB]">{t.reflex.tapPrompt}</p>
            <button
              type="button"
              onClick={handleStart}
              className="btn-antique-gold mt-5 cursor-pointer rounded-xl px-7 py-3 font-display text-xs font-bold tracking-[0.16em]"
            >
              {t.startGame}
            </button>
          </div>
        )}

        {phase === 'playing' && (
          <button
            key={target.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleHit();
            }}
            aria-label="Target"
            style={{ left: `${target.x}%`, top: `${target.y}%` }}
            className="absolute flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 border-[#FFF3D1] bg-gradient-to-br from-[#F5E0A6] via-[#C5A869] to-[#8C6423] text-[#0B0F18] shadow-[0_0_28px_rgba(230,210,162,0.85)] transition-transform duration-75 active:scale-90 sm:h-16 sm:w-16"
          >
            <Compass className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true" />
          </button>
        )}

        {phase === 'done' && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex h-full flex-col items-center justify-center p-6 text-center"
          >
            <Trophy className="h-11 w-11 text-[#E6D2A2]" aria-hidden="true" />
            <h3 className="font-display mt-3 text-2xl font-bold text-[#F7E8C4]">
              {t.reflex.doneTitle}
            </h3>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-6 text-xs">
              <div>
                <p className="text-[#C5A869]">{t.score}</p>
                <p className="font-mono-num text-xl font-bold text-[#F7E8C4]">{score}</p>
              </div>
              <div>
                <p className="text-[#C5A869]">{t.reflex.hits}</p>
                <p className="font-mono-num text-xl font-bold text-[#F7E8C4]">{hits}</p>
              </div>
              <div>
                <p className="text-[#C5A869]">{t.accuracy}</p>
                <p className="font-mono-num text-xl font-bold text-[#F7E8C4]">{accuracy}%</p>
              </div>
              <div>
                <p className="text-[#C5A869]">{t.avgReaction}</p>
                <p className="font-mono-num text-xl font-bold text-[#F7E8C4]">
                  {avgReaction > 0 ? `${avgReaction} ms` : '—'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleStart}
              className="btn-antique-gold mt-6 cursor-pointer rounded-xl px-7 py-3 font-display text-xs font-bold tracking-[0.16em]"
            >
              {t.playAgain}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ========================================================================== */
/* ARCADE CONTAINER                                                           */
/* ========================================================================== */
export function GamesArcadeView({
  language,
  activeGame,
  onSelectGame,
  onBack,
}: GamesArcadeViewProps) {
  const t = UI_COPY[language].games;
  const [muted, setMuted] = useState(false);

  const toggleMute = () => {
    setMuted((prev) => {
      const next = !prev;
      setGameAudioMuted(next);
      return next;
    });
  };

  const tabs: { id: MiniGameId; label: string; icon: typeof Compass }[] = [
    { id: 'memory', label: t.memory.title, icon: Compass },
    { id: '2048', label: t.g2048.title, icon: Grid2x2 },
    { id: 'reflex', label: t.reflex.title, icon: Zap },
  ];

  const contextLabel =
    language === 'DE' ? 'MITROX · SPIELE' : language === 'EN' ? 'MITROX · GAMES' : 'MITROX · IGRICE';

  return (
    <div className="relative z-10 min-h-[calc(100vh-61px)] pb-16">
      <BackBar language={language} onBack={onBack} contextLabel={contextLabel} />

      <section className="mx-auto max-w-[1160px] px-4 pt-6 md:px-8 md:pt-8">
        <div className="water-droplet-glass flex flex-col justify-between gap-4 rounded-3xl p-5 sm:flex-row sm:items-center sm:p-7">
          <div className="flex items-center gap-4">
            <img
              src={ASSETS.mascotEmblem}
              alt="JobLibelle Arcade"
              referrerPolicy="no-referrer"
              className="h-14 w-14 shrink-0 rounded-full border border-[#E6D2A2]/80 object-cover shadow-md"
            />
            <div>
              <p className="font-display text-xs font-semibold tracking-[0.2em] uppercase text-[#E6D2A2]">
                {t.kicker}
              </p>
              <h1 className="font-display mt-1 text-2xl font-bold text-[#F7E8C4] sm:text-3xl">
                {t.headline}
              </h1>
              <p className="mt-1 text-xs text-[#E5E7EB]/85 sm:text-sm">{t.subcopy}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleMute}
            className="inline-flex min-h-[40px] self-start cursor-pointer items-center gap-2 rounded-xl border border-[#E6D2A2]/45 bg-[#060C18]/75 px-3.5 py-2 text-xs font-semibold text-[#F7E8C4] whitespace-nowrap shrink-0 hover:border-[#F7E8C4] sm:self-center"
          >
            {muted ? (
              <VolumeX className="h-4 w-4 text-[#C5A869]" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4 text-[#E6D2A2]" aria-hidden="true" />
            )}
            <span>{muted ? t.soundOff : t.soundOn}</span>
          </button>
        </div>

        {/* Game Switcher Tabs */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeGame === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectGame(tab.id)}
                className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border px-5 py-2.5 font-display text-xs font-bold tracking-[0.12em] whitespace-nowrap transition-colors ${
                  active
                    ? 'border-[#F7E8C4] bg-[#C5A869] text-[#0E121A]'
                    : 'border-[#E6D2A2]/45 bg-[#060C18]/80 text-[#F7E8C4] backdrop-blur-md hover:border-[#F7E8C4]'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Mini-Game */}
        <div className="mt-6">
          {activeGame === 'memory' && <MemoryMatchGame language={language} />}
          {activeGame === '2048' && <Game2048 language={language} />}
          {activeGame === 'reflex' && <ReflexTapGame language={language} />}
        </div>
      </section>
    </div>
  );
}

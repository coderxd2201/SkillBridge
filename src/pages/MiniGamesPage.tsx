import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Brain,
  Bug,
  CheckCircle2,
  Clock,
  Gamepad2,
  GitCompare,
  Layers,
  ListOrdered,
  RotateCcw,
  Sparkles,
  Zap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SkillLevel } from '../types';

type GameId = 'debugger' | 'memory' | 'speed' | 'logic' | 'concept' | 'algorithm';

interface GameMeta {
  id: GameId;
  title: string;
  desc: string;
  instructions: string;
  xp: number;
  icon: React.ReactNode;
  color: string;
}

const GAMES: GameMeta[] = [
  {
    id: 'debugger',
    title: 'Code Debugger',
    desc: 'Spot and fix real bugs in JavaScript/TypeScript & Python snippets.',
    instructions: 'Inspect the code snippet and choose the option that correctly fixes the bug.',
    xp: 90,
    icon: <Bug className="w-5 h-5" />,
    color: 'from-rose-500 to-orange-400',
  },
  {
    id: 'memory',
    title: 'Memory Match',
    desc: 'Flip cards to pair core technologies with their exact definitions.',
    instructions: 'Click two cards to reveal them. Match all 4 pairs in as few moves as possible!',
    xp: 85,
    icon: <Layers className="w-5 h-5" />,
    color: 'from-blue-500 to-cyan-400',
  },
  {
    id: 'speed',
    title: 'Speed Quiz',
    desc: 'Beat the 12-second countdown per question in a rapid-fire CS sprint.',
    instructions: 'Select the correct answer before the timer hits zero. Faster streaks boost your score!',
    xp: 100,
    icon: <Zap className="w-5 h-5" />,
    color: 'from-amber-500 to-yellow-400',
  },
  {
    id: 'logic',
    title: 'Logic Challenge',
    desc: 'Solve boolean, pattern, and algorithmic reasoning puzzles.',
    instructions: 'Analyze the logical sequence or condition and pick the valid conclusion.',
    xp: 90,
    icon: <Brain className="w-5 h-5" />,
    color: 'from-violet-500 to-fuchsia-400',
  },
  {
    id: 'concept',
    title: 'Concept Match',
    desc: 'Connect engineering concepts with their matching real-world definitions.',
    instructions: 'Select a concept on the left, then click its matching definition on the right.',
    xp: 85,
    icon: <GitCompare className="w-5 h-5" />,
    color: 'from-emerald-500 to-teal-400',
  },
  {
    id: 'algorithm',
    title: 'Algorithm Puzzle',
    desc: 'Arrange scrambled algorithm steps into the exact execution order.',
    instructions: 'Use the Up/Down arrows to sort the steps from first to last, then check your order.',
    xp: 95,
    icon: <ListOrdered className="w-5 h-5" />,
    color: 'from-indigo-500 to-sky-400',
  },
];

export const MiniGamesPage: React.FC = () => {
  const { recordGameWin, t } = useApp();
  const [activeGame, setActiveGame] = useState<GameId | null>(null);
  const [difficulty, setDifficulty] = useState<SkillLevel>('Beginner');

  const meta = GAMES.find((g) => g.id === activeGame);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">{t('games.title')}</h2>
          <p className="text-sm text-slate-400 mt-0.5">{t('games.subtitle')}</p>
        </div>
        <div className="flex items-center gap-2 glass-card rounded-xl px-3 py-2">
          <span className="text-xs text-slate-400">{t('games.difficulty')}:</span>
          {(['Beginner', 'Intermediate', 'Advanced'] as SkillLevel[]).map((lvl) => (
            <button
              key={lvl}
              onClick={() => setDifficulty(lvl)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                difficulty === lvl ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {!activeGame ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {GAMES.map((game) => (
            <div
              key={game.id}
              className="glass-card glass-card-hover rounded-2xl p-5 flex flex-col justify-between border border-slate-800"
            >
              <div>
                <div
                  className={`w-11 h-11 rounded-xl bg-gradient-to-br ${game.color} flex items-center justify-center text-white mb-4 shadow-lg`}
                >
                  {game.icon}
                </div>
                <h3 className="font-display font-bold text-lg text-white">{game.title}</h3>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{game.desc}</p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-xs font-semibold text-cyan-400">+{game.xp} XP</span>
                <button
                  onClick={() => setActiveGame(game.id)}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
                >
                  <Gamepad2 className="w-3.5 h-3.5" />
                  {t('games.playNow')}
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-card rounded-2xl p-6 border border-slate-700/60 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setActiveGame(null)}
                className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <h3 className="font-display text-xl font-bold text-white">{meta?.title}</h3>
                <p className="text-xs text-slate-400">
                  {t('games.instructions')}: {meta?.instructions}
                </p>
              </div>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-500/15 text-cyan-300 border border-blue-500/30">
              {difficulty} • +{meta?.xp} XP
            </span>
          </div>

          {activeGame === 'debugger' && (
            <CodeDebuggerGame
              difficulty={difficulty}
              onFinish={(score) => recordGameWin('Code Debugger', score, meta?.xp ?? 90)}
            />
          )}
          {activeGame === 'memory' && (
            <MemoryMatchGame
              onFinish={(score) => recordGameWin('Memory Match', score, meta?.xp ?? 85)}
            />
          )}
          {activeGame === 'speed' && (
            <SpeedQuizGame
              onFinish={(score) => recordGameWin('Speed Quiz', score, meta?.xp ?? 100)}
            />
          )}
          {activeGame === 'logic' && (
            <LogicChallengeGame
              onFinish={(score) => recordGameWin('Logic Challenge', score, meta?.xp ?? 90)}
            />
          )}
          {activeGame === 'concept' && (
            <ConceptMatchGame
              onFinish={(score) => recordGameWin('Concept Match', score, meta?.xp ?? 85)}
            />
          )}
          {activeGame === 'algorithm' && (
            <AlgorithmPuzzleGame
              onFinish={(score) => recordGameWin('Algorithm Puzzle', score, meta?.xp ?? 95)}
            />
          )}
        </div>
      )}
    </div>
  );
};

/* ---------------- 1. CODE DEBUGGER ---------------- */
const DEBUG_LEVELS = [
  {
    title: 'Async Fetch Bug',
    code: `async function getUser(id) {\n  const res = fetch('/api/users/' + id);\n  const data = await res.json();\n  return data;\n}`,
    options: [
      'Add `await` before `fetch(...)`',
      'Remove `async` from the function',
      'Replace `const` with `var`',
    ],
    correct: 0,
  },
  {
    title: 'Off-By-One Loop Bug',
    code: `function sumArray(nums) {\n  let total = 0;\n  for (let i = 0; i <= nums.length; i++) {\n    total += nums[i];\n  }\n  return total;\n}`,
    options: [
      'Start `i` at `1` instead of `0`',
      'Change `i <= nums.length` to `i < nums.length`',
      'Return `i` instead of `total`',
    ],
    correct: 1,
  },
  {
    title: 'React State Mutation Bug',
    code: `function addItem(items, setItems, newItem) {\n  items.push(newItem);\n  setItems(items);\n}`,
    options: [
      'Use `setItems([...items, newItem])` for a new array reference',
      'Call `items.pop()` first',
      'Wrap `items.push` in `setTimeout`',
    ],
    correct: 0,
  },
];

const CodeDebuggerGame: React.FC<{ difficulty: SkillLevel; onFinish: (score: number) => void }> = ({
  onFinish,
}) => {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const current = DEBUG_LEVELS[idx];

  const handlePick = (optIdx: number) => {
    if (feedback) return;
    const isRight = optIdx === current.correct;
    const nextScore = isRight ? score + 35 : score;
    if (isRight) setScore(nextScore);
    setFeedback(isRight ? 'Correct fix! +35 pts' : 'Not quite — check the highlighted logic.');

    setTimeout(() => {
      setFeedback(null);
      if (idx + 1 < DEBUG_LEVELS.length) {
        setIdx(idx + 1);
      } else {
        setDone(true);
        onFinish(Math.min(100, nextScore));
      }
    }, 900);
  };

  const restart = () => {
    setIdx(0);
    setScore(0);
    setDone(false);
    setFeedback(null);
  };

  if (done) {
    return (
      <GameCompleteBanner score={Math.min(100, score)} onRestart={restart} />
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-xs text-slate-400">
        <span>
          Snippet {idx + 1} of {DEBUG_LEVELS.length}: <strong className="text-white">{current.title}</strong>
        </span>
        <span className="text-cyan-400 font-semibold">Score: {score}</span>
      </div>
      <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-cyan-200 font-mono overflow-x-auto">
        {current.code}
      </pre>
      <div className="space-y-2">
        {current.options.map((opt, i) => (
          <button
            key={opt}
            onClick={() => handlePick(i)}
            className="w-full text-left p-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-blue-500/50 text-sm text-slate-200 transition cursor-pointer"
          >
            {opt}
          </button>
        ))}
      </div>
      {feedback && <p className="text-sm font-semibold text-cyan-400">{feedback}</p>}
    </div>
  );
};

/* ---------------- 2. MEMORY MATCH ---------------- */
const MEMORY_PAIRS = [
  { pairId: 'api', text: 'REST API' },
  { pairId: 'api', text: 'Stateless HTTP endpoints' },
  { pairId: 'dom', text: 'Virtual DOM' },
  { pairId: 'dom', text: 'In-memory UI tree diffing' },
  { pairId: 'jwt', text: 'JWT' },
  { pairId: 'jwt', text: 'Signed auth token' },
  { pairId: 'sql', text: 'SQL Index' },
  { pairId: 'sql', text: 'Speeds up DB lookups' },
];

const MemoryMatchGame: React.FC<{ onFinish: (score: number) => void }> = ({ onFinish }) => {
  const [cards, setCards] = useState(() =>
    [...MEMORY_PAIRS]
      .sort(() => Math.random() - 0.5)
      .map((c, i) => ({ ...c, uid: i, flipped: false, matched: false }))
  );
  const [selected, setSelected] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [done, setDone] = useState(false);

  const flipCard = (uid: number) => {
    if (selected.length === 2) return;
    const card = cards.find((c) => c.uid === uid);
    if (!card || card.flipped || card.matched) return;

    const nextCards = cards.map((c) => (c.uid === uid ? { ...c, flipped: true } : c));
    setCards(nextCards);
    const nextSel = [...selected, uid];
    setSelected(nextSel);

    if (nextSel.length === 2) {
      setMoves((m) => m + 1);
      const [a, b] = nextSel.map((id) => nextCards.find((c) => c.uid === id)!);
      if (a.pairId === b.pairId) {
        const matchedCards = nextCards.map((c) =>
          c.uid === a.uid || c.uid === b.uid ? { ...c, matched: true } : c
        );
        setCards(matchedCards);
        setSelected([]);
        if (matchedCards.every((c) => c.matched)) {
          const finalScore = Math.max(50, 100 - moves * 5);
          setDone(true);
          onFinish(finalScore);
        }
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) => (c.uid === a.uid || c.uid === b.uid ? { ...c, flipped: false } : c))
          );
          setSelected([]);
        }, 700);
      }
    }
  };

  const restart = () => {
    setCards(
      [...MEMORY_PAIRS]
        .sort(() => Math.random() - 0.5)
        .map((c, i) => ({ ...c, uid: i, flipped: false, matched: false }))
    );
    setSelected([]);
    setMoves(0);
    setDone(false);
  };

  if (done) return <GameCompleteBanner score={Math.max(50, 100 - moves * 5)} onRestart={restart} />;

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-xs text-slate-400">
        <span>Moves: {moves}</span>
        <button onClick={restart} className="text-cyan-400 hover:underline flex items-center gap-1 cursor-pointer">
          <RotateCcw className="w-3.5 h-3.5" /> Restart
        </button>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {cards.map((card) => (
          <button
            key={card.uid}
            onClick={() => flipCard(card.uid)}
            className={`h-24 p-3 rounded-xl border text-xs font-semibold flex items-center justify-center text-center transition cursor-pointer ${
              card.matched
                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200'
                : card.flipped
                ? 'bg-blue-600/20 border-blue-500 text-white'
                : 'bg-slate-900 border-slate-800 hover:border-slate-600 text-slate-500'
            }`}
          >
            {card.flipped || card.matched ? card.text : '?'}
          </button>
        ))}
      </div>
    </div>
  );
};

/* ---------------- 3. SPEED QUIZ ---------------- */
const SPEED_QUESTIONS = [
  { q: 'Which HTTP status code means "Unauthorized"?', opts: ['200', '401', '404', '500'], ans: 1 },
  { q: 'Which data structure uses LIFO (Last-In, First-Out)?', opts: ['Queue', 'Stack', 'Graph', 'Tree'], ans: 1 },
  { q: 'What does CSS stand for?', opts: ['Cascading Style Sheets', 'Computer Style Syntax', 'Core Script System'], ans: 0 },
  { q: 'Binary search requires the input array to be:', opts: ['Empty', 'Sorted', 'Reversed'], ans: 1 },
];

const SpeedQuizGame: React.FC<{ onFinish: (score: number) => void }> = ({ onFinish }) => {
  const [idx, setIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(12);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (idx + 1 < SPEED_QUESTIONS.length) {
            setIdx((i) => i + 1);
            return 12;
          } else {
            setDone(true);
            onFinish(score);
            return 0;
          }
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [idx, done, score, onFinish]);

  const answer = (optIdx: number) => {
    const isRight = optIdx === SPEED_QUESTIONS[idx].ans;
    const nextScore = isRight ? score + 25 : score;
    setScore(nextScore);
    if (idx + 1 < SPEED_QUESTIONS.length) {
      setIdx(idx + 1);
      setTimeLeft(12);
    } else {
      setDone(true);
      onFinish(nextScore);
    }
  };

  const restart = () => {
    setIdx(0);
    setTimeLeft(12);
    setScore(0);
    setDone(false);
  };

  if (done) return <GameCompleteBanner score={score} onRestart={restart} />;

  const q = SPEED_QUESTIONS[idx];
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs">
        <span className="text-slate-400">
          Question {idx + 1}/{SPEED_QUESTIONS.length}
        </span>
        <span className="inline-flex items-center gap-1.5 text-amber-400 font-semibold">
          <Clock className="w-4 h-4" /> {timeLeft}s
        </span>
      </div>
      <p className="text-base font-semibold text-white">{q.q}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {q.opts.map((opt, i) => (
          <button
            key={opt}
            onClick={() => answer(i)}
            className="p-3.5 rounded-xl bg-slate-900 hover:bg-blue-600/20 border border-slate-800 hover:border-blue-500 text-sm text-white text-left transition cursor-pointer"
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
};

/* ---------------- 4. LOGIC CHALLENGE ---------------- */
const LOGIC_PUZZLES = [
  {
    prompt: 'What is the next number in the sequence: 2, 6, 12, 20, 30, __?',
    options: ['38', '40', '42', '44'],
    correct: 2,
  },
  {
    prompt: 'If `(A && !B)` is true, what must be the boolean values of A and B?',
    options: ['A = true, B = false', 'A = false, B = true', 'A = true, B = true'],
    correct: 0,
  },
  {
    prompt: 'A binary tree of height 3 (root at height 0) can have at most how many nodes?',
    options: ['7', '15', '8', '12'],
    correct: 1,
  },
];

const LogicChallengeGame: React.FC<{ onFinish: (score: number) => void }> = ({ onFinish }) => {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const pick = (i: number) => {
    const nextScore = i === LOGIC_PUZZLES[idx].correct ? score + 35 : score;
    setScore(nextScore);
    if (idx + 1 < LOGIC_PUZZLES.length) {
      setIdx(idx + 1);
    } else {
      setDone(true);
      onFinish(Math.min(100, nextScore));
    }
  };

  if (done) {
    return (
      <GameCompleteBanner
        score={Math.min(100, score)}
        onRestart={() => {
          setIdx(0);
          setScore(0);
          setDone(false);
        }}
      />
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-xs text-slate-400">
        Puzzle {idx + 1}/{LOGIC_PUZZLES.length} • Score: <span className="text-cyan-400">{score}</span>
      </p>
      <p className="text-base font-semibold text-white">{LOGIC_PUZZLES[idx].prompt}</p>
      <div className="space-y-2">
        {LOGIC_PUZZLES[idx].options.map((o, i) => (
          <button
            key={o}
            onClick={() => pick(i)}
            className="w-full text-left p-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-violet-500 text-sm text-white transition cursor-pointer"
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
};

/* ---------------- 5. CONCEPT MATCH ---------------- */
const CONCEPT_PAIRS = [
  { id: 'c1', concept: 'Memoization', def: 'Caching function results for repeated inputs' },
  { id: 'c2', concept: 'Idempotency', def: 'Repeating a request yields the same state' },
  { id: 'c3', concept: 'Polymorphism', def: 'Different types sharing a unified interface' },
  { id: 'c4', concept: 'Debounce', def: 'Delaying execution until input pauses' },
];

const ConceptMatchGame: React.FC<{ onFinish: (score: number) => void }> = ({ onFinish }) => {
  const [selectedConcept, setSelectedConcept] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [shuffledDefs] = useState(() => [...CONCEPT_PAIRS].sort(() => Math.random() - 0.5));
  const [mistakes, setMistakes] = useState(0);

  const handleDefClick = (defId: string) => {
    if (!selectedConcept || matchedIds.includes(defId)) return;
    if (selectedConcept === defId) {
      const next = [...matchedIds, defId];
      setMatchedIds(next);
      setSelectedConcept(null);
      if (next.length === CONCEPT_PAIRS.length) {
        onFinish(Math.max(60, 100 - mistakes * 10));
      }
    } else {
      setMistakes((m) => m + 1);
      setSelectedConcept(null);
    }
  };

  if (matchedIds.length === CONCEPT_PAIRS.length) {
    return (
      <GameCompleteBanner
        score={Math.max(60, 100 - mistakes * 10)}
        onRestart={() => {
          setMatchedIds([]);
          setMistakes(0);
          setSelectedConcept(null);
        }}
      />
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-xs text-slate-400">
        Matched {matchedIds.length}/{CONCEPT_PAIRS.length} • Mistakes: {mistakes}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2.5">
          {CONCEPT_PAIRS.map((item) => {
            const done = matchedIds.includes(item.id);
            const active = selectedConcept === item.id;
            return (
              <button
                key={item.id}
                disabled={done}
                onClick={() => setSelectedConcept(item.id)}
                className={`w-full p-3.5 rounded-xl border text-left text-sm font-semibold transition cursor-pointer ${
                  done
                    ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                    : active
                    ? 'bg-blue-600/25 border-blue-500 text-white'
                    : 'bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-600'
                }`}
              >
                {item.concept}
              </button>
            );
          })}
        </div>
        <div className="space-y-2.5">
          {shuffledDefs.map((item) => {
            const done = matchedIds.includes(item.id);
            return (
              <button
                key={item.id}
                disabled={done}
                onClick={() => handleDefClick(item.id)}
                className={`w-full p-3.5 rounded-xl border text-left text-xs transition cursor-pointer ${
                  done
                    ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                    : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-cyan-500/50'
                }`}
              >
                {item.def}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* ---------------- 6. ALGORITHM PUZZLE ---------------- */
const CORRECT_ALGO_STEPS = [
  '1. Initialize left = 0 and right = array.length - 1',
  '2. Compute mid = Math.floor((left + right) / 2)',
  '3. If array[mid] === target, return mid',
  '4. Narrow search half by updating left or right pointer',
];

const AlgorithmPuzzleGame: React.FC<{ onFinish: (score: number) => void }> = ({ onFinish }) => {
  const [steps, setSteps] = useState(() => [
    CORRECT_ALGO_STEPS[2],
    CORRECT_ALGO_STEPS[0],
    CORRECT_ALGO_STEPS[3],
    CORRECT_ALGO_STEPS[1],
  ]);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  const move = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= steps.length) return;
    const copy = [...steps];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    setSteps(copy);
    setError('');
  };

  const checkOrder = () => {
    const isCorrect = steps.every((s, idx) => s === CORRECT_ALGO_STEPS[idx]);
    if (isCorrect) {
      setDone(true);
      onFinish(100);
    } else {
      setError('Order is not quite right yet! Think through Binary Search execution.');
    }
  };

  if (done) {
    return (
      <GameCompleteBanner
        score={100}
        onRestart={() => {
          setSteps([
            CORRECT_ALGO_STEPS[2],
            CORRECT_ALGO_STEPS[0],
            CORRECT_ALGO_STEPS[3],
            CORRECT_ALGO_STEPS[1],
          ]);
          setDone(false);
          setError('');
        }}
      />
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-sm font-semibold text-white">Order the steps of Binary Search:</p>
      <div className="space-y-2">
        {steps.map((step, i) => (
          <div
            key={step}
            className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-900 border border-slate-800"
          >
            <span className="text-xs sm:text-sm text-slate-200">{step}</span>
            <div className="flex gap-1.5 shrink-0">
              <button
                onClick={() => move(i, -1)}
                disabled={i === 0}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-slate-200 cursor-pointer"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => move(i, 1)}
                disabled={i === steps.length - 1}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-slate-200 cursor-pointer"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
      {error && <p className="text-xs text-rose-400">{error}</p>}
      <button
        onClick={checkOrder}
        className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-xs font-semibold cursor-pointer"
      >
        Verify Sequence
      </button>
    </div>
  );
};

const GameCompleteBanner: React.FC<{ score: number; onRestart: () => void }> = ({
  score,
  onRestart,
}) => (
  <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3 animate-pop-in">
    <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
    <h4 className="font-display text-xl font-bold text-white">Challenge Complete!</h4>
    <p className="text-sm text-slate-300">
      Final Score: <strong className="text-cyan-400">{score}/100</strong> • XP has been added to your profile!
    </p>
    <button
      onClick={onRestart}
      className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
    >
      <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
      Play Again
    </button>
  </div>
);

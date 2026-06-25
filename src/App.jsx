import { useState, useCallback, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import ReactConfetti from 'react-confetti';
import { Toaster, toast } from 'react-hot-toast';
import { Plus, Share2, RotateCcw, ChevronDown } from 'lucide-react';

import SpinWheel from './components/SpinWheel';
import RestaurantItem from './components/RestaurantItem';
import WinnerCard from './components/WinnerCard';
import HistoryLog from './components/HistoryLog';
import PresetGroups from './components/PresetGroups';
import { useLocalStorage } from './hooks/useLocalStorage';
import { generateId, EMOJI_SUGGESTIONS } from './utils/constants';

import styles from './App.module.css';

const EMOJI_CYCLE = EMOJI_SUGGESTIONS;

function formatTime(date) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function parseURLRestaurants() {
  try {
    const params = new URLSearchParams(window.location.search);
    const data = params.get('r');
    if (!data) return null;
    const parsed = JSON.parse(atob(data));
    return Array.isArray(parsed) ? parsed.map((r) => ({ ...r, id: generateId() })) : null;
  } catch {
    return null;
  }
}

export default function App() {
  const [restaurants, setRestaurants] = useLocalStorage('cr-restaurants', []);
  const [history, setHistory] = useLocalStorage('cr-history', []);
  const [nameInput, setNameInput] = useState('');
  const [emojiInput, setEmojiInput] = useState('🍕');
  const [emojiIdx, setEmojiIdx] = useState(0);
  const [currentAngle, setCurrentAngle] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [winner, setWinner] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [vetoed, setVetoed] = useState([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowSize, setWindowSize] = useState({ w: window.innerWidth, h: window.innerHeight });
  const [showHistory, setShowHistory] = useState(false);
  const animRef = useRef(null);
  const inputRef = useRef(null);
  const angleRef = useRef(0);
  const urlLoaded = useRef(false);

  useEffect(() => {
    if (!urlLoaded.current) {
      urlLoaded.current = true;
      const fromURL = parseURLRestaurants();
      if (fromURL && fromURL.length) {
        setRestaurants(fromURL);
        toast.success(`Loaded ${fromURL.length} restaurants from shared link!`);
        window.history.replaceState({}, '', window.location.pathname);
      }
    }
  }, []);

  useEffect(() => {
    const onResize = () => setWindowSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const activeRestaurants = restaurants.filter((r) => !vetoed.includes(r.id));

  const addRestaurant = useCallback(() => {
    const name = nameInput.trim();
    if (!name) { inputRef.current?.focus(); return; }
    if (restaurants.some((r) => r.name.toLowerCase() === name.toLowerCase())) {
      toast.error('Already on the list!'); return;
    }
    setRestaurants((prev) => [...prev, { id: generateId(), name, emoji: emojiInput || '🍽️' }]);
    setNameInput('');
    const next = (emojiIdx + 1) % EMOJI_CYCLE.length;
    setEmojiIdx(next);
    setEmojiInput(EMOJI_CYCLE[next]);
    setWinner(null); setConfirmed(false);
    inputRef.current?.focus();
  }, [nameInput, emojiInput, emojiIdx, restaurants, setRestaurants]);

  const removeRestaurant = useCallback((id) => {
    setRestaurants((prev) => prev.filter((r) => r.id !== id));
    setVetoed((prev) => prev.filter((v) => v !== id));
    setWinner(null); setConfirmed(false);
  }, [setRestaurants]);

  const loadPreset = useCallback((presetItems) => {
    const newOnes = presetItems
      .filter((p) => !restaurants.some((r) => r.name === p.name))
      .map((p) => ({ ...p, id: generateId() }));
    if (!newOnes.length) { toast('All already added!'); return; }
    setRestaurants((prev) => [...prev, ...newOnes]);
    toast.success(`Added ${newOnes.length} restaurants`);
    setWinner(null); setConfirmed(false);
  }, [restaurants, setRestaurants]);

  const clearAll = useCallback(() => {
    setRestaurants([]);
    setVetoed([]);
    setWinner(null);
    setConfirmed(false);
    toast('Cleared!');
  }, [setRestaurants]);

  const spin = useCallback(() => {
    if (spinning || activeRestaurants.length < 2) return;
    if (animRef.current) cancelAnimationFrame(animRef.current);
    setSpinning(true); setWinner(null); setConfirmed(false);

    const count = activeRestaurants.length;
    const sliceAngle = (Math.PI * 2) / count;
    const winnerIdx = Math.floor(Math.random() * count);
    const extraSpins = (8 + Math.random() * 6) * Math.PI * 2;
    const targetDelta = extraSpins - winnerIdx * sliceAngle - sliceAngle / 2;
    const startAngle = angleRef.current;
    const startTime = performance.now();
    const duration = 3000 + Math.random() * 1000;

    function easeOut(t) { return 1 - Math.pow(1 - t, 4); }

    function step(now) {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      const angle = startAngle + targetDelta * easeOut(t);
      angleRef.current = angle;
      setCurrentAngle(angle);
      if (t < 1) { animRef.current = requestAnimationFrame(step); }
      else {
        setSpinning(false);
        const w = activeRestaurants[winnerIdx];
        setWinner(w);
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 4000);
        toast.success(`${w.emoji} ${w.name}!`, { duration: 2500 });
      }
    }
    animRef.current = requestAnimationFrame(step);
  }, [spinning, activeRestaurants]);

  const handleVeto = useCallback(() => {
    if (!winner) return;
    setVetoed((prev) => [...prev, winner.id]);
    setWinner(null); setConfirmed(false);
  }, [winner]);

  const handleConfirm = useCallback(() => {
    if (!winner) return;
    setConfirmed(true);
    const entry = { ...winner, time: formatTime(new Date()), id: generateId() };
    setHistory((prev) => [...prev.slice(-19), entry]);
    setVetoed([]);
  }, [winner, setHistory]);

  const handleReset = useCallback(() => {
    setVetoed([]); setWinner(null); setConfirmed(false);
  }, []);

  const handleShare = useCallback(() => {
    const payload = restaurants.map(({ name, emoji }) => ({ name, emoji }));
    const encoded = btoa(JSON.stringify(payload));
    const url = `${window.location.origin}${window.location.pathname}?r=${encoded}`;
    navigator.clipboard.writeText(url).then(() => {
      toast.success('Share link copied!');
    }).catch(() => toast.error('Could not copy link'));
  }, [restaurants]);

  const canSpin = activeRestaurants.length >= 2 && !spinning;

  return (
    <div className={styles.app}>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: '#16161a',
            color: '#f0f0f5',
            border: '1px solid rgba(255,255,255,0.08)',
            fontFamily: 'Plus Jakarta Sans, sans-serif',
            fontSize: '14px',
          },
        }}
      />
      {showConfetti && (
        <ReactConfetti
          width={windowSize.w}
          height={windowSize.h}
          recycle={false}
          numberOfPieces={220}
          gravity={0.25}
          colors={['#7c6ef5','#22c55e','#f97316','#06b6d4','#e879f9','#facc15']}
        />
      )}

      <header className={styles.header}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>🎰</span>
          <span className={styles.logoText}>Crave Roulette</span>
        </div>
        <p className={styles.tagline}>Can't decide where to eat? Let fate choose.</p>
      </header>

      <main className={styles.main}>
        <div className={styles.layout}>
          <div className={styles.leftPanel}>
            <div className={styles.inputSection}>
              <h2 className={styles.sectionLabel}>Add restaurants</h2>
              <div className={styles.inputRow}>
                <input
                  type="text"
                  className={styles.emojiField}
                  value={emojiInput}
                  onChange={(e) => setEmojiInput(e.target.value)}
                  maxLength={2}
                  aria-label="Emoji"
                />
                <input
                  ref={inputRef}
                  type="text"
                  className={styles.nameField}
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addRestaurant()}
                  placeholder="Restaurant name..."
                  maxLength={35}
                  aria-label="Restaurant name"
                />
                <button className={styles.addBtn} onClick={addRestaurant} aria-label="Add restaurant">
                  <Plus size={18} />
                </button>
              </div>
              <PresetGroups onLoad={loadPreset} />
            </div>

            <div className={styles.listSection}>
              <div className={styles.listHeader}>
                <span className={styles.sectionLabel}>
                  Your list
                  {restaurants.length > 0 && (
                    <span className={styles.countBadge}>{restaurants.length}</span>
                  )}
                </span>
                {restaurants.length > 0 && (
                  <div className={styles.listActions}>
                    <button className={styles.iconBtn} onClick={handleShare} title="Share list">
                      <Share2 size={14} />
                    </button>
                    <button className={styles.iconBtn} onClick={handleReset} title="Clear vetoes">
                      <RotateCcw size={14} />
                    </button>
                    <button className={styles.clearAllBtn} onClick={clearAll}>Clear all</button>
                  </div>
                )}
              </div>

              <div className={styles.list} role="list" aria-label="Restaurant list">
                <AnimatePresence mode="popLayout">
                  {restaurants.length === 0 ? (
                    <motion.div
                      className={styles.emptyState}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <span className={styles.emptyIcon}>🍽️</span>
                      <p>Add at least 2 restaurants to spin</p>
                    </motion.div>
                  ) : (
                    restaurants.map((r, i) => (
                      <RestaurantItem
                        key={r.id}
                        restaurant={r}
                        index={i}
                        isVetoed={vetoed.includes(r.id)}
                        onRemove={removeRestaurant}
                      />
                    ))
                  )}
                </AnimatePresence>
              </div>
            </div>

            {history.length > 0 && (
              <button className={styles.historyToggle} onClick={() => setShowHistory(v => !v)}>
                Past picks ({history.length})
                <ChevronDown size={14} style={{ transform: showHistory ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
              </button>
            )}
            <AnimatePresence>
              {showHistory && (
                <HistoryLog history={history} onClear={() => setHistory([])} />
              )}
            </AnimatePresence>
          </div>

          <div className={styles.rightPanel}>
            <div className={styles.wheelWrap}>
              <div className={styles.wheelPointer} aria-hidden="true" />
              <SpinWheel
                restaurants={activeRestaurants}
                currentAngle={currentAngle}
                size={300}
              />
            </div>

            <button
              className={`${styles.spinBtn} ${spinning ? styles.spinBtnSpinning : ''}`}
              onClick={spin}
              disabled={!canSpin}
              aria-label="Spin the wheel"
            >
              {spinning ? 'Spinning…' : (
                <>
                  <span>🎯</span>
                  {activeRestaurants.length < 2 ? 'Add 2+ restaurants' : 'Spin the wheel'}
                </>
              )}
            </button>

            <AnimatePresence mode="wait">
              {(winner || confirmed) && (
                <WinnerCard
                  key={winner?.id || 'confirmed'}
                  winner={winner || (confirmed ? restaurants.find(r => r.id === history[history.length-1]?.id) : null)}
                  onVeto={handleVeto}
                  onConfirm={handleConfirm}
                  confirmed={confirmed}
                />
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      <footer className={styles.footer}>
        <p>Built with React · <a href="https://github.com/naziashakil27/crave-roulette" target="_blank" rel="noopener noreferrer">View on GitHub</a></p>
      </footer>
    </div>
  );
}

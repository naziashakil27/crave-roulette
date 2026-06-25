import { motion } from 'framer-motion';
import { RotateCcw, CheckCircle, ExternalLink } from 'lucide-react';
import styles from './WinnerCard.module.css';

export default function WinnerCard({ winner, onVeto, onConfirm, confirmed }) {
  if (!winner) return null;

  if (confirmed) {
    return (
      <motion.div
        className={styles.confirmed}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      >
        <CheckCircle size={28} className={styles.confirmIcon} />
        <p className={styles.confirmLabel}>Tonight's mission:</p>
        <p className={styles.confirmName}>{winner.emoji} {winner.name}</p>
        <a
          href={`https://www.google.com/maps/search/${encodeURIComponent(winner.name)}`}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.mapsLink}
        >
          Open in Maps <ExternalLink size={12} />
        </a>
      </motion.div>
    );
  }

  return (
    <motion.div
      className={styles.card}
      initial={{ scale: 0.85, opacity: 0, y: 10 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 500, damping: 25 }}
    >
      <p className={styles.preLabel}>The wheel has spoken</p>
      <div className={styles.winnerEmoji}>{winner.emoji}</div>
      <h2 className={styles.winnerName}>{winner.name}</h2>
      <div className={styles.actions}>
        <button className={styles.vetoBtn} onClick={onVeto}>
          <RotateCcw size={15} />
          Veto & re-spin
        </button>
        <button className={styles.confirmBtn} onClick={onConfirm}>
          Let's go! 🎉
        </button>
      </div>
    </motion.div>
  );
}

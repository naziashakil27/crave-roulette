import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Trash2 } from 'lucide-react';
import styles from './HistoryLog.module.css';

export default function HistoryLog({ history, onClear }) {
  if (!history.length) return null;

  return (
    <motion.div
      className={styles.wrap}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className={styles.header}>
        <span className={styles.label}>
          <Clock size={13} style={{ verticalAlign: -2 }} /> Past picks
        </span>
        <button className={styles.clearBtn} onClick={onClear}>
          <Trash2 size={12} /> clear
        </button>
      </div>
      <div className={styles.list}>
        <AnimatePresence>
          {history.slice().reverse().map((item) => (
            <motion.div
              key={item.id}
              className={styles.entry}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
            >
              <span className={styles.entryEmoji}>{item.emoji}</span>
              <span className={styles.entryName}>{item.name}</span>
              <span className={styles.entryTime}>{item.time}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

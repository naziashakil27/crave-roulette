import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { getSliceColor } from '../utils/constants';
import styles from './RestaurantItem.module.css';

export default function RestaurantItem({ restaurant, index, isVetoed, onRemove }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -10, scale: 0.97 }}
      animate={{ opacity: isVetoed ? 0.4 : 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: -20, scale: 0.95 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={styles.item}
    >
      <span
        className={styles.dot}
        style={{ background: getSliceColor(index) }}
        aria-hidden="true"
      />
      <span className={styles.emoji} aria-hidden="true">{restaurant.emoji}</span>
      <span className={styles.name}>{restaurant.name}</span>
      {isVetoed && (
        <span className={styles.vetoBadge}>vetoed</span>
      )}
      <button
        className={styles.removeBtn}
        onClick={() => onRemove(restaurant.id)}
        aria-label={`Remove ${restaurant.name}`}
      >
        <X size={14} />
      </button>
    </motion.div>
  );
}

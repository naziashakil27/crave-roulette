import styles from './PresetGroups.module.css';
import { PRESET_GROUPS } from '../utils/constants';
import { Zap } from 'lucide-react';

export default function PresetGroups({ onLoad }) {
  return (
    <div className={styles.wrap}>
      <p className={styles.label}>
        <Zap size={12} style={{ verticalAlign: -1 }} /> Quick-load a group
      </p>
      <div className={styles.pills}>
        {PRESET_GROUPS.map((group) => (
          <button
            key={group.name}
            className={styles.pill}
            onClick={() => onLoad(group.restaurants)}
          >
            {group.icon} {group.name}
          </button>
        ))}
      </div>
    </div>
  );
}

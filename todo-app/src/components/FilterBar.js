import React from 'react';
import styles from './FilterBar.module.css';

const FILTERS = ['todas', 'pendentes', 'concluídas'];

export default function FilterBar({ current, onChange, onClearDone }) {
  return (
    <div className={styles.bar}>
      {FILTERS.map(f => (
        <button
          key={f}
          className={`${styles.btn} ${current === f ? styles.active : ''}`}
          onClick={() => onChange(f)}
        >
          {f.charAt(0).toUpperCase() + f.slice(1)}
        </button>
      ))}
      <button className={styles.clearBtn} onClick={onClearDone}>
        Limpar concluídas
      </button>
    </div>
  );
}

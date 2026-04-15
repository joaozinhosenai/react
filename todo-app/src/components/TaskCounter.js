import React from 'react';
import styles from './TaskCounter.module.css';

export default function TaskCounter({ tasks }) {
  const total = tasks.length;
  const done = tasks.filter(t => t.done).length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  const cards = [
    { label: 'Total',       value: total,    bg: '#e6f1fb', color: '#0c447c' },
    { label: 'Concluídas',  value: done,     bg: '#eaf3de', color: '#27500a' },
    { label: 'Progresso',   value: pct + '%', bg: '#eeedfe', color: '#3c3489' },
  ];

  return (
    <div className={styles.grid}>
      {cards.map(c => (
        <div key={c.label} className={styles.card} style={{ background: c.bg }}>
          <span className={styles.label} style={{ color: c.color }}>{c.label}</span>
          <span className={styles.value} style={{ color: c.color }}>{c.value}</span>
        </div>
      ))}
    </div>
  );
}

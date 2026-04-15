import React, { useState } from 'react';
import ColorPicker from './ColorPicker';
import COLORS from '../constants/colors';
import styles from './AddTask.module.css';

export default function AddTask({ onAdd }) {
  const [text, setText] = useState('');
  const [color, setColor] = useState(COLORS[0].value);

  function handleSubmit() {
    if (text.trim()) {
      onAdd(text.trim(), color);
      setText('');
      setColor(COLORS[0].value);
    }
  }

  return (
    <div className={styles.card}>
      <div className={styles.row}>
        <input
          type="text"
          className={styles.input}
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          placeholder="Nova tarefa..."
        />
        <button className={styles.addBtn} onClick={handleSubmit}>
          + Adicionar
        </button>
      </div>
      <div className={styles.colorRow}>
        <span className={styles.colorLabel}>Cor:</span>
        <ColorPicker value={color} onChange={setColor} />
      </div>
    </div>
  );
}

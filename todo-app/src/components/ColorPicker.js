import React from 'react';
import COLORS from '../constants/colors';
import styles from './ColorPicker.module.css';

export default function ColorPicker({ value, onChange }) {
  return (
    <div className={styles.picker}>
      {COLORS.map(c => (
        <button
          key={c.value}
          title={c.label}
          onClick={() => onChange(c.value)}
          className={styles.swatch}
          style={{
            background: c.value,
            border: value === c.value
              ? '2.5px solid #333'
              : '1px solid #ccc',
          }}
        />
      ))}
    </div>
  );
}

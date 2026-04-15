import React, { useState } from 'react';
import ColorPicker from './ColorPicker';
import COLORS from '../constants/colors';
import styles from './TaskItem.module.css';

export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task.text);
  const [draftColor, setDraftColor] = useState(task.color);

  const colorObj = COLORS.find(c => c.value === task.color) || COLORS[0];

  function saveEdit() {
    if (draft.trim()) {
      onEdit(task.id, draft.trim(), draftColor);
    }
    setEditing(false);
  }

  function cancelEdit() {
    setDraft(task.text);
    setDraftColor(task.color);
    setEditing(false);
  }

  return (
    <div
      className={styles.item}
      style={{ background: task.color, opacity: task.done ? 0.7 : 1 }}
    >
      {editing ? (
        <div>
          <input
            autoFocus
            type="text"
            className={styles.editInput}
            value={draft}
            onChange={e => setDraft(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter') saveEdit();
              if (e.key === 'Escape') cancelEdit();
            }}
          />
          <ColorPicker value={draftColor} onChange={setDraftColor} />
          <div className={styles.editActions}>
            <button className={styles.saveBtn} onClick={saveEdit}>Salvar</button>
            <button onClick={cancelEdit}>Cancelar</button>
          </div>
        </div>
      ) : (
        <div className={styles.row}>
          <input
            type="checkbox"
            className={styles.checkbox}
            checked={task.done}
            onChange={() => onToggle(task.id)}
          />
          <span
            className={styles.text}
            style={{
              color: colorObj.text,
              textDecoration: task.done ? 'line-through' : 'none',
            }}
          >
            {task.text}
          </span>
          <div className={styles.actions}>
            <button
              className={styles.editBtn}
              style={{ color: colorObj.text, borderColor: colorObj.text + '55' }}
              onClick={() => setEditing(true)}
            >
              Editar
            </button>
            <button className={styles.deleteBtn} onClick={() => onDelete(task.id)}>
              Excluir
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

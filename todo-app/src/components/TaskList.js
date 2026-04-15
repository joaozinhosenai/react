import React from 'react';
import TaskItem from './TaskItem';
import styles from './TaskList.module.css';

export default function TaskList({ tasks, filter, onToggle, onDelete, onEdit }) {
  if (tasks.length === 0) {
    return (
      <p className={styles.empty}>
        {filter === 'todas'
          ? 'Nenhuma tarefa ainda. Adicione uma acima!'
          : 'Nenhuma tarefa neste filtro.'}
      </p>
    );
  }

  return (
    <div>
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}

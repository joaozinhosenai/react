import React, { useState } from 'react';
import AddTask from './components/AddTask';
import TaskList from './components/TaskList';
import FilterBar from './components/FilterBar';
import TaskCounter from './components/TaskCounter';
import useLocalStorage from './hooks/useLocalStorage';
import styles from './App.module.css';

export default function App() {
  const [tasks, setTasks] = useLocalStorage('tasks_v1', []);
  const [filter, setFilter] = useState('todas');

  function addTask(text, color) {
    setTasks(prev => [{ id: Date.now(), text, color, done: false }, ...prev]);
  }

  function toggleTask(id) {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  }

  function deleteTask(id) {
    setTasks(prev => prev.filter(t => t.id !== id));
  }

  function editTask(id, text, color) {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, text, color } : t));
  }

  function clearDone() {
    setTasks(prev => prev.filter(t => !t.done));
  }

  const filtered = tasks.filter(t =>
    filter === 'todas' ? true : filter === 'pendentes' ? !t.done : t.done
  );

  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        <h1 className={styles.title}>Lista de Tarefas</h1>
        <p className={styles.subtitle}>Dados salvos automaticamente no navegador</p>

        <TaskCounter tasks={tasks} />
        <AddTask onAdd={addTask} />
        <FilterBar current={filter} onChange={setFilter} onClearDone={clearDone} />
        <TaskList
          tasks={filtered}
          filter={filter}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onEdit={editTask}
        />
      </div>
    </div>
  );
}

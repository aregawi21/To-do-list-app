import React from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useTheme } from './hooks/useTheme';
import TaskInput from './components/TaskInput/TaskInput';
import TaskList from './components/TaskList/TaskList';
import Filter from './components/Filter/Filter';
import Header from './components/Header/Header';
import styles from './App.module.css';

function App() {
  const [tasks, setTasks] = useLocalStorage('tasks', []);
  const [filter, setFilter] = React.useState('all');
  const { theme, toggleTheme } = useTheme();

  // Add new task
  const addTask = (taskText, category, dueDate) => {
    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
      category: category || 'Personal',
      dueDate: dueDate || null,
      createdAt: new Date().toISOString()
    };
    setTasks([newTask, ...tasks]);
  };

  // Edit task
  const editTask = (id, newText) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, text: newText } : task
    ));
  };

  // Toggle task completion
  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Clear completed tasks
  const clearCompleted = () => {
    setTasks(tasks.filter(task => !task.completed));
  };

  // Reorder tasks (drag and drop)
  const reorderTasks = (startIndex, endIndex) => {
    const result = Array.from(tasks);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    setTasks(result);
  };

  // Filter tasks
  const getFilteredTasks = () => {
    switch (filter) {
      case 'active':
        return tasks.filter(task => !task.completed);
      case 'completed':
        return tasks.filter(task => task.completed);
      default:
        return tasks;
    }
  };

  const filteredTasks = getFilteredTasks();
  const activeCount = tasks.filter(task => !task.completed).length;
  const completedCount = tasks.filter(task => task.completed).length;

  return (
    <div className={styles.app}>
      <div className={styles.container}>
        <Header theme={theme} toggleTheme={toggleTheme} />
        
        <TaskInput onAddTask={addTask} />
        
        <Filter 
          filter={filter} 
          setFilter={setFilter}
          activeCount={activeCount}
          completedCount={completedCount}
        />
        
        <TaskList
          tasks={filteredTasks}
          onToggleTask={toggleTask}
          onEditTask={editTask}
          onDeleteTask={deleteTask}
          onReorderTasks={reorderTasks}
        />
        
        {completedCount > 0 && (
          <button 
            className={styles.clearButton}
            onClick={clearCompleted}
          >
            Clear Completed ({completedCount})
          </button>
        )}
      </div>
    </div>
  );
}

export default App;

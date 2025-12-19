import React, { useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import styles from './TaskInput.module.css';

/**
 * TaskInput component for adding new tasks
 */
const TaskInput = ({ onAddTask }) => {
  const [taskText, setTaskText] = useState('');
  const [category, setCategory] = useState('Personal');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (taskText.trim()) {
      onAddTask(taskText.trim(), category, dueDate);
      setTaskText('');
      setDueDate('');
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.inputGroup}>
        <input
          type="text"
          className={styles.input}
          placeholder="Add a new task..."
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
        />
        <button 
          type="submit" 
          className={styles.addButton}
          aria-label="Add task"
        >
          <FiPlus size={20} />
        </button>
      </div>
      
      <div className={styles.options}>
        <select 
          className={styles.select}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="Personal">Personal</option>
          <option value="Work">Work</option>
          <option value="Shopping">Shopping</option>
          <option value="Health">Health</option>
          <option value="Other">Other</option>
        </select>
        
        <input
          type="date"
          className={styles.dateInput}
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
      </div>
    </form>
  );
};

export default TaskInput;

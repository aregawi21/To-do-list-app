import React, { useState } from 'react';
import { FiEdit2, FiTrash2, FiCheck, FiX, FiCalendar } from 'react-icons/fi';
import { MdDragIndicator } from 'react-icons/md';
import styles from './TaskItem.module.css';

/**
 * TaskItem component for individual task display and actions
 */
const TaskItem = ({ task, onToggle, onEdit, onDelete, isDragging }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const handleEdit = () => {
    if (editText.trim() && editText !== task.text) {
      onEdit(task.id, editText.trim());
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(task.text);
    setIsEditing(false);
  };

  const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    if (date.toDateString() === today.toDateString()) return 'Today';
    if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow';
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const isOverdue = () => {
    if (!task.dueDate) return false;
    return new Date(task.dueDate) < new Date() && !task.completed;
  };

  return (
    <div 
      className={`${styles.taskItem} ${task.completed ? styles.completed : ''} ${isDragging ? styles.dragging : ''}`}
    >
      <div className={styles.dragHandle}>
        <MdDragIndicator size={20} />
      </div>

      <button
        className={styles.checkbox}
        onClick={() => onToggle(task.id)}
        aria-label="Toggle task completion"
      >
        {task.completed && <FiCheck size={16} />}
      </button>

      <div className={styles.content}>
        {isEditing ? (
          <input
            type="text"
            className={styles.editInput}
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleEdit()}
            autoFocus
          />
        ) : (
          <>
            <span className={styles.text}>{task.text}</span>
            <div className={styles.meta}>
              <span className={styles.category}>{task.category}</span>
              {task.dueDate && (
                <span className={`${styles.dueDate} ${isOverdue() ? styles.overdue : ''}`}>
                  <FiCalendar size={12} />
                  {formatDate(task.dueDate)}
                </span>
              )}
            </div>
          </>
        )}
      </div>

      <div className={styles.actions}>
        {isEditing ? (
          <>
            <button
              className={`${styles.actionButton} ${styles.save}`}
              onClick={handleEdit}
              aria-label="Save"
            >
              <FiCheck size={18} />
            </button>
            <button
              className={`${styles.actionButton} ${styles.cancel}`}
              onClick={handleCancel}
              aria-label="Cancel"
            >
              <FiX size={18} />
            </button>
          </>
        ) : (
          <>
            <button
              className={styles.actionButton}
              onClick={() => setIsEditing(true)}
              aria-label="Edit task"
            >
              <FiEdit2 size={16} />
            </button>
            <button
              className={`${styles.actionButton} ${styles.delete}`}
              onClick={() => onDelete(task.id)}
              aria-label="Delete task"
            >
              <FiTrash2 size={16} />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default TaskItem;

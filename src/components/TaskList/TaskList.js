import React from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import TaskItem from '../TaskItem/TaskItem';
import styles from './TaskList.module.css';

/**
 * TaskList component for displaying all tasks with drag and drop
 */
const TaskList = ({ tasks, onToggleTask, onEditTask, onDeleteTask, onReorderTasks }) => {
  const handleDragEnd = (result) => {
    if (!result.destination) return;
    onReorderTasks(result.source.index, result.destination.index);
  };

  if (tasks.length === 0) {
    return (
      <div className={styles.empty}>
        <p>No tasks yet. Add one to get started!</p>
      </div>
    );
  }

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Droppable droppableId="tasks">
        {(provided) => (
          <div
            className={styles.taskList}
            {...provided.droppableProps}
            ref={provided.innerRef}
          >
            {tasks.map((task, index) => (
              <Draggable key={task.id} draggableId={String(task.id)} index={index}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                  >
                    <TaskItem
                      task={task}
                      onToggle={onToggleTask}
                      onEdit={onEditTask}
                      onDelete={onDeleteTask}
                      isDragging={snapshot.isDragging}
                    />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
};

export default TaskList;

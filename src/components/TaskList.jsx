import React from 'react'
import TaskCard from './TaskCard'
import './TaskList.css'

const TaskList = ({ tasks, onEdit, onDelete, userRole }) => {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <p>No tasks found. Create your first task!</p>
      </div>
    )
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
          userRole={userRole}
        />
      ))}
    </div>
  )
}

export default TaskList


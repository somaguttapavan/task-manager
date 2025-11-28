import React from 'react'
import './TaskCard.css'

const TaskCard = ({ task, onEdit, onDelete, userRole }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const getStatusClass = (status) => {
    switch (status) {
      case 'Completed':
        return 'status-completed'
      case 'In Progress':
        return 'status-in-progress'
      default:
        return 'status-pending'
    }
  }

  const isOverdue = (dueDate) => {
    return new Date(dueDate) < new Date() && task.status !== 'Completed'
  }

  return (
    <div className={`task-card ${isOverdue(task.dueDate) ? 'overdue' : ''}`}>
      <div className="task-header">
        <h3>{task.title}</h3>
        <span className={`status-badge ${getStatusClass(task.status)}`}>
          {task.status}
        </span>
      </div>
      
      {task.description && (
        <p className="task-description">{task.description}</p>
      )}
      
      <div className="task-meta">
        <div className="task-due-date">
          <strong>Due:</strong> {formatDate(task.dueDate)}
          {isOverdue(task.dueDate) && (
            <span className="overdue-label"> (Overdue)</span>
          )}
        </div>
        
        {userRole === 'admin' && task.owner && (
          <div className="task-owner">
            <strong>Owner:</strong> {task.owner.name} ({task.owner.email})
          </div>
        )}
      </div>
      
      <div className="task-actions">
        <button
          className="btn btn-secondary"
          onClick={() => onEdit(task)}
        >
          Edit
        </button>
        <button
          className="btn btn-danger"
          onClick={() => onDelete(task._id)}
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default TaskCard


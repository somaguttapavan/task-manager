import React, { useState, useEffect, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import axios from 'axios'
import TaskList from '../components/TaskList'
import TaskForm from '../components/TaskForm'
import UserList from '../components/UserList'
import './Dashboard.css'

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext)
  const navigate = useNavigate()
  const [tasks, setTasks] = useState([])
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [showTaskForm, setShowTaskForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [showUsers, setShowUsers] = useState(false)

  useEffect(() => {
    fetchTasks()
    if (user?.role === 'admin') {
      fetchUsers()
    }
  }, [user, search, statusFilter])

  const fetchTasks = async () => {
    try {
      const params = {}
      if (search) params.search = search
      if (statusFilter) params.status = statusFilter
      
      const response = await axios.get('/api/tasks', { params })
      setTasks(response.data)
    } catch (error) {
      console.error('Error fetching tasks:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchUsers = async () => {
    try {
      const response = await axios.get('/api/admin/users')
      setUsers(response.data)
    } catch (error) {
      console.error('Error fetching users:', error)
    }
  }

  const handleCreateTask = () => {
    setEditingTask(null)
    setShowTaskForm(true)
  }

  const handleEditTask = (task) => {
    setEditingTask(task)
    setShowTaskForm(true)
  }

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return
    }

    try {
      const response = await axios.delete(`/api/tasks/${taskId}`)
      console.log('Delete response:', response.data)
      
      // Remove the task from the local state immediately
      setTasks(tasks.filter(task => task._id !== taskId))
    } catch (error) {
      console.error('Delete error:', error.response?.data || error.message)
      alert(error.response?.data?.msg || 'Error deleting task')
      // Refresh tasks on error to sync with server
      fetchTasks()
    }
  }

  const handleTaskSaved = () => {
    setShowTaskForm(false)
    setEditingTask(null)
    fetchTasks()
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  if (loading) {
    return <div className="container">Loading...</div>
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="container">
          <div className="header-content">
            <h1>Task Manager</h1>
            <div className="header-actions">
              <span className="user-info">
                Welcome, {user?.name} ({user?.role})
              </span>
              {user?.role === 'admin' && (
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowUsers(!showUsers)}
                >
                  {showUsers ? 'Hide Users' : 'View All Users'}
                </button>
              )}
              <button className="btn btn-secondary" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="container">
        {showUsers && user?.role === 'admin' && (
          <div className="section">
            <h2>All Users</h2>
            <UserList users={users} />
          </div>
        )}

        <div className="section">
          <div className="section-header">
            <h2>Tasks</h2>
            <button className="btn btn-primary" onClick={handleCreateTask}>
              + New Task
            </button>
          </div>

          <div className="filters">
            <input
              type="text"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-input"
            />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="filter-select"
            >
              <option value="">All Status</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <TaskList
            tasks={tasks}
            onEdit={handleEditTask}
            onDelete={handleDeleteTask}
            userRole={user?.role}
          />
        </div>
      </main>

      {showTaskForm && (
        <TaskForm
          task={editingTask}
          onClose={() => {
            setShowTaskForm(false)
            setEditingTask(null)
          }}
          onSave={handleTaskSaved}
        />
      )}
    </div>
  )
}

export default Dashboard


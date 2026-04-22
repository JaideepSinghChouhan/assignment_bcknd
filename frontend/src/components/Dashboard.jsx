import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Plus, Edit2, Trash2, Clock, CheckCircle } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Modal state
  const [isEditing, setIsEditing] = useState(false);
  const [currentTask, setCurrentTask] = useState(null);
  const [formData, setFormData] = useState({ title: '', description: '', status: 'pending' });

  const fetchTasks = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/tasks');
      setTasks(res.data);
    } catch (err) {
      setError('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (currentTask) {
        await axios.put(`http://localhost:5000/api/tasks/${currentTask.id}`, formData);
      } else {
        await axios.post('http://localhost:5000/api/tasks', formData);
      }
      setIsEditing(false);
      setCurrentTask(null);
      setFormData({ title: '', description: '', status: 'pending' });
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save task');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete task');
    }
  };

  const openEdit = (task) => {
    setCurrentTask(task);
    setFormData({ title: task.title, description: task.description, status: task.status });
    setIsEditing(true);
  };

  const openCreate = () => {
    setCurrentTask(null);
    setFormData({ title: '', description: '', status: 'pending' });
    setIsEditing(true);
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">My Tasks</h1>
          <p className="dashboard-subtitle">Manage your daily priorities</p>
        </div>
        <button onClick={openCreate} className="btn-primary create-btn">
          <Plus size={18} /> New Task
        </button>
      </div>

      {error && <div className="alert error">{error}</div>}

      {loading ? (
        <div className="loading">Loading tasks...</div>
      ) : (
        <div className="task-grid">
          {tasks.length === 0 ? (
            <div className="empty-state">No tasks found. Create one!</div>
          ) : (
            tasks.map(task => (
              <div key={task.id} className={`task-card status-${task.status}`}>
                <div className="task-card-header">
                  <h3 className="task-title">{task.title}</h3>
                  <div className="task-actions">
                    {(user.role === 'admin' || task.userId === user.id) && (
                      <>
                        <button onClick={() => openEdit(task)} className="icon-btn edit-btn"><Edit2 size={16} /></button>
                        <button onClick={() => handleDelete(task.id)} className="icon-btn delete-btn"><Trash2 size={16} /></button>
                      </>
                    )}
                  </div>
                </div>
                <p className="task-desc">{task.description}</p>
                <div className="task-footer">
                  <span className="status-badge">
                    {task.status === 'completed' ? <CheckCircle size={14} /> : <Clock size={14} />}
                    {task.status}
                  </span>
                  {user.role === 'admin' && <span className="user-indicator">User ID: {task.userId}</span>}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Modal for Create/Edit */}
      {isEditing && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>{currentTask ? 'Edit Task' : 'Create Task'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Title</label>
                <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea rows="3" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Status</label>
                <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              <div className="modal-actions">
                <button type="button" onClick={() => setIsEditing(false)} className="btn-secondary">Cancel</button>
                <button type="submit" className="btn-primary">Save Task</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;

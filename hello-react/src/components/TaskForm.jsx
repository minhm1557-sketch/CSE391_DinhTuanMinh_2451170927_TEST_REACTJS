import { useState } from 'react';

export default function TaskForm({ onAddTask, onClose }) {
  const [taskName, setTaskName] = useState('');
  const [priority, setPriority] = useState('Low');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (taskName.trim()) {
      onAddTask(taskName, priority);
      setTaskName('');
      setPriority('Low');
    }
  };

  return (
    <div className="card p-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold mb-0">Add Task</h3>
        <button 
          className="btn-close"
          onClick={onClose}
          title="Close form"
        ></button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="form-label fw-semibold">Task Name</label>
          <input
            type="text"
            className="form-control"
            placeholder="Type your task here..."
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
            required
          />
        </div>

        <div className="mb-4">
          <label className="form-label fw-semibold">Priority</label>
          <div className="d-flex gap-2">
            <button
              type="button"
              className={`btn ${priority === 'High' ? 'btn-danger' : 'btn-outline-danger'}`}
              onClick={() => setPriority('High')}
            >
              High
            </button>
            <button
              type="button"
              className={`btn ${priority === 'Medium' ? 'btn-warning' : 'btn-outline-warning'}`}
              onClick={() => setPriority('Medium')}
            >
              Medium
            </button>
            <button
              type="button"
              className={`btn ${priority === 'Low' ? 'btn-success' : 'btn-outline-success'}`}
              onClick={() => setPriority('Low')}
            >
              Low
            </button>
          </div>
        </div>

        <div className="text-end">
          <button type="submit" className="btn btn-secondary">
            Add
          </button>
        </div>
      </form>
    </div>
  );
}


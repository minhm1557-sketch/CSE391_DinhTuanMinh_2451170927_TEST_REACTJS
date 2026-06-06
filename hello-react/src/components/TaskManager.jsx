import { useState } from 'react';
import TaskList from './TaskList';
import TaskForm from './TaskForm';

export default function TaskManager() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      name: 'Go to gym',
      priority: 'High',
      priorityClass: 'text-danger',
      status: 'To Do',
      statusClass: 'text-bg-secondary',
    },
    {
      id: 2,
      name: 'Read a book',
      priority: 'Low',
      priorityClass: 'text-success',
      status: 'Done',
      statusClass: 'text-bg-success',
    },
    {
      id: 3,
      name: 'Go to market',
      priority: 'Medium',
      priorityClass: 'text-warning',
      status: 'In Progress',
      statusClass: 'text-bg-warning',
    },
  ]);

  const [showForm, setShowForm] = useState(false);

  const handleAddTask = (taskName, priority) => {
    const newTask = {
      id: Math.max(...tasks.map(t => t.id), 0) + 1,
      name: taskName,
      priority: priority,
      priorityClass: priority === 'High' ? 'text-danger' : priority === 'Medium' ? 'text-warning' : 'text-success',
      status: 'To Do',
      statusClass: 'text-bg-secondary',
    };
    setTasks([...tasks, newTask]);
    setShowForm(false);
  };

  const handleEditTask = (task) => {
    console.log('Edit task:', task);
  };

  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const handleAddClick = () => {
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
  };

  return (
    <div className="container py-5">
      <TaskList 
        tasks={tasks}
        onAddClick={handleAddClick}
        onEdit={handleEditTask}
        onDelete={handleDeleteTask}
      />
      {showForm && (
        <TaskForm 
          onAddTask={handleAddTask}
          onClose={handleCloseForm}
        />
      )}
    </div>
  );
}


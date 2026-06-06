import TaskItem from './TaskItem';

export default function TaskList({ tasks, onAddClick, onEdit, onDelete }) {
  return (
    <div className="card p-3 mb-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="fw-bold">Task List</h1>
        <button 
          className="btn btn-primary"
          onClick={onAddClick}
          title="Add new task"
        >
          <i className="bi bi-plus-lg"></i>
          Add Task
        </button>
      </div>

      {tasks && tasks.length > 0 ? (
        tasks.map((task) => (
          <TaskItem 
            key={task.id} 
            task={task}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))
      ) : (
        <div className="text-center py-4 text-secondary">
          No tasks yet. Click "Add Task" to create one!
        </div>
      )}
    </div>
  );
}


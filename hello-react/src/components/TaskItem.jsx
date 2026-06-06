export default function TaskItem({ task, onEdit, onDelete }) {
  return (
    <div className="card mb-3">
      <div className="card-body">
        <div className="row align-items-center">
          <div className="col-md-4">
            <small className="text-secondary">Task</small>
            <div>{task.name}</div>
          </div>

          <div className="col-md-2">
            <small className="text-secondary">Priority</small>
            <div className={`fw-bold ${task.priorityClass}`}>
              {task.priority}
            </div>
          </div>

          <div className="col-md-2">
            <span className={`badge ${task.statusClass}`}>
              {task.status}
            </span>
          </div>

          <div className="col-md-2"></div>

          <div className="col-md-2 text-end">
            <button
              className="btn btn-link text-dark p-0 me-3"
              onClick={() => onEdit(task)}
              title="Edit task"
            >
              <i className="bi bi-pencil-square fs-4"></i>
            </button>
            <button
              className="btn btn-link text-danger p-0"
              onClick={() => onDelete(task.id)}
              title="Delete task"
            >
              <i className="bi bi-trash fs-4"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


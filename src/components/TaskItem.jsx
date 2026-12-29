function TaskItem({ task, completeTask, deleteTask }) {
  return (
    <li className={`task-row${task.completed ? " is-completed" : ""}`}>
      <input
        className="task-checkbox"
        type="checkbox"
        checked={task.completed}
        aria-label={`${task.completed ? "Mark as not done" : "Mark as done"}: ${task.title}`}
        onChange={() => completeTask(task.id)}
      />
      <span className="task-title">{task.title}</span>
      <span className="task-status">{task.completed ? "Done" : "In progress"}</span>
      <button
        className="delete-task"
        type="button"
        aria-label={`Delete ${task.title}`}
        onClick={() => deleteTask(task.id)}
      >
        <span aria-hidden="true">&times;</span>
      </button>
    </li>
  );
}

export default TaskItem;

function TaskForm({ task, setTask, addTask }) {
  function handleSubmit(e) {
    e.preventDefault();
    if (!task.trim()) return;
    addTask();
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        className="task-input"
        type="text"
        placeholder="Add a task, e.g. Review biology notes"
        aria-label="New task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button className="add-task-button" type="submit">
        <span aria-hidden="true">+</span> Add task
      </button>
    </form>
  );
}

export default TaskForm;

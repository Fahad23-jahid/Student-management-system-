import TaskItem from "./TaskItem";

function TaskList({ tasks, completeTask, deleteTask, filter }) {
  if (tasks.length === 0) {
    const emptyMessage = filter === "completed"
      ? ["Nothing completed yet", "Finish a task and it will show up here."]
      : filter === "active"
        ? ["All caught up", "There are no tasks left to do."]
        : ["Your list is clear", "Add a task above to get started."];

    return (
      <div className="empty-state">
        <div>
          <strong>{emptyMessage[0]}</strong>
          <p>{emptyMessage[1]}</p>
        </div>
      </div>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          completeTask={completeTask}
          deleteTask={deleteTask}
        />
      ))}
    </ul>
  );
}

export default TaskList;

import { useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import "./App.css";

const filters = [
  { label: "All tasks", value: "all" },
  { label: "To do", value: "active" },
  { label: "Completed", value: "completed" },
];

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  function addTask() {
    const title = task.trim();
    if (!title) return;

    setTasks((currentTasks) => [
      ...currentTasks,
      { id: Date.now(), title, completed: false },
    ]);
    setTask("");
  }

  function completeTask(id) {
    setTasks((currentTasks) =>
      currentTasks.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    );
  }

  function deleteTask(id) {
    setTasks((currentTasks) => currentTasks.filter((item) => item.id !== id));
  }

  const completedTasks = tasks.filter((item) => item.completed).length;
  const remainingTasks = tasks.length - completedTasks;
  const completionRate = tasks.length
    ? Math.round((completedTasks / tasks.length) * 100)
    : 0;
  const visibleTasks = tasks.filter((item) => {
    if (filter === "active") return !item.completed;
    if (filter === "completed") return item.completed;
    return true;
  });

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="m6.5 12.5 3.3 3.3 7.7-8"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.2"
              />
            </svg>
          </span>
          <span>study<span className="brand-light">desk</span></span>
        </div>
        <span className="topbar-note">A little more focus, every day.</span>
      </header>

      <section className="welcome">
        <div>
          <p className="eyebrow">YOUR STUDY SPACE</p>
          <h1>Make room for what matters.</h1>
          <p className="welcome-copy">
            Keep coursework moving, one task at a time.
          </p>
        </div>
        <div
          className="progress-card"
          role="group"
          aria-label={`${completionRate}% complete`}
        >
          <div className="progress-ring" style={{ "--progress": `${completionRate}%` }}>
            <span>{completionRate}<small>%</small></span>
          </div>
          <div>
            <strong>Progress so far</strong>
            <span>{tasks.length ? "Keep your momentum going" : "Your next win starts here"}</span>
          </div>
        </div>
      </section>

      <section className="stats-grid" aria-label="Task overview">
        <article className="stat-card">
          <span className="stat-icon total-icon" aria-hidden="true">▤</span>
          <div><span className="stat-label">Total tasks</span><strong>{tasks.length}</strong></div>
        </article>
        <article className="stat-card">
          <span className="stat-icon todo-icon" aria-hidden="true">◷</span>
          <div><span className="stat-label">Still to do</span><strong>{remainingTasks}</strong></div>
        </article>
        <article className="stat-card">
          <span className="stat-icon done-icon" aria-hidden="true">✓</span>
          <div><span className="stat-label">Completed</span><strong>{completedTasks}</strong></div>
        </article>
      </section>

      <section className="workspace">
        <div className="workspace-heading">
          <div>
            <p className="eyebrow">YOUR PLAN</p>
            <h2>Tasks</h2>
          </div>
          <span className="task-count">{tasks.length} {tasks.length === 1 ? "task" : "tasks"}</span>
        </div>

        <TaskForm task={task} setTask={setTask} addTask={addTask} />

        <div className="task-toolbar">
          <div className="filter-tabs" role="group" aria-label="Filter tasks">
            {filters.map((option) => (
              <button
                className={`filter-tab${filter === option.value ? " is-active" : ""}`}
                key={option.value}
                onClick={() => setFilter(option.value)}
                type="button"
                aria-pressed={filter === option.value}
              >
                {option.label}
                {option.value === "all" && <span>{tasks.length}</span>}
              </button>
            ))}
          </div>
        </div>

        <TaskList
          tasks={visibleTasks}
          completeTask={completeTask}
          deleteTask={deleteTask}
          filter={filter}
        />
      </section>

      <footer className="app-footer">
        <span>Small steps add up.</span>
        <span>Made for the work in front of you.</span>
      </footer>
    </main>
  );
}

export default App;

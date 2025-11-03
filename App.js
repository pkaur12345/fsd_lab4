import React, { useState } from "react";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");
  const [tasks, setTasks] = useState([
    { title: "Design Homepage", description: "Create a clean homepage layout" },
    { title: "Fix Bugs", description: "Debug and optimize the app" },
  ]);
  const [newTask, setNewTask] = useState({ title: "", description: "" });

  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.title || !newTask.description) return;
    setTasks([...tasks, newTask]);
    setNewTask({ title: "", description: "" });
  };

  const deleteTask = (index) => {
    const updated = tasks.filter((_, i) => i !== index);
    setTasks(updated);
  };

  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">
          Task<span>Master</span>
        </h2>
        <ul>
          <li onClick={() => setPage("home")} className={page === "home" ? "active" : ""}>Home</li>
          <li onClick={() => setPage("about")} className={page === "about" ? "active" : ""}>About</li>
          <li onClick={() => setPage("tasks")} className={page === "tasks" ? "active" : ""}>Tasks</li>
          <li onClick={() => setPage("contact")} className={page === "contact" ? "active" : ""}>Contact</li>
        </ul>
      </nav>

      {/* Page Content */}
      <main className="content">
        {page === "home" && (
          <section className="home">
            <h1>Welcome to TaskMaster 👋</h1>
            <p>Your personal task manager to stay organized and productive.</p>
          </section>
        )}

        {page === "about" && (
          <section className="about">
            <h1>About TaskMaster</h1>
            <p>
              TaskMaster helps you manage your to-do list efficiently.
              You can create, view, and delete tasks easily — all in one place.
            </p>
          </section>
        )}

        {page === "tasks" && (
          <section className="tasks">
            <h1>Your Tasks</h1>

            {/* Create Task Form */}
            <form className="task-form" onSubmit={addTask}>
              <input
                type="text"
                placeholder="Task Title"
                value={newTask.title}
                onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
              />
              <textarea
                placeholder="Task Description"
                value={newTask.description}
                onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
              ></textarea>
              <button type="submit">Add Task</button>
            </form>

            {/* Task List */}
            <div className="task-list">
              {tasks.map((task, index) => (
                <div key={index} className="task-card">
                  <div>
                    <h3>{task.title}</h3>
                    <p>{task.description}</p>
                  </div>
                  <button className="delete-btn" onClick={() => deleteTask(index)}>✕</button>
                </div>
              ))}
            </div>
          </section>
        )}

        {page === "contact" && (
          <section className="contact">
            <h1>Contact Us</h1>
            <p>We’d love to hear from you!</p>
            <form className="contact-form">
              <input type="text" placeholder="Your Name" />
              <input type="email" placeholder="Your Email" />
              <textarea placeholder="Your Message" rows="4"></textarea>
              <button type="submit">Send Message</button>
            </form>
          </section>
        )}
      </main>

      <footer className="footer">
        <p>© 2025 TaskMaster — Built with ❤️ using React</p>
      </footer>
    </div>
  );
}

export default App;

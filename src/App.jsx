
import { useState, useEffect } from 'react';
import './App.css';

function App() {

  // Load saved tasks
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('myTasks');

    return savedTasks
      ? JSON.parse(savedTasks)
      : [
          { id: 1, title: 'Learn React', completed: false },
          { id: 2, title: 'Practice JavaScript', completed: false },
          { id: 3, title: 'Build a project', completed: false }
        ];
  });

  const [input, setInput] = useState('');

  // Save tasks whenever they change
  useEffect(() => {
    localStorage.setItem('myTasks', JSON.stringify(tasks));
  }, [tasks]);

  // Add task
  const addTask = () => {
    if (!input.trim()) {
      alert('Please enter a task!');
      return;
    }

    const newTask = {
      id: Date.now(),
      title: input,
      completed: false
    };

    setTasks([...tasks, newTask]);
    setInput('');
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Complete task
  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    ));
  };

  const completedTasks = tasks.filter(
    task => task.completed
  ).length;

  const remainingTasks = tasks.length - completedTasks;

  return (
    <div className="app">

      <header>
        <h1>My Todo App</h1>
        <p>Organize your day, one task at a time.</p>
      </header>

      <main className="todo-container">

        <h2>My Tasks</h2>

        <div className="stats">
          <div className="stat">
            <h3>{tasks.length}</h3>
            <p>Total</p>
          </div>

          <div className="stat">
            <h3>{completedTasks}</h3>
            <p>Completed</p>
          </div>

          <div className="stat">
            <h3>{remainingTasks}</h3>
            <p>Remaining</p>
          </div>
        </div>

        <div className="input-group">
          <input
            type="text"
            placeholder="Enter a new task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button onClick={addTask}>Add Task</button>
        </div>

        <div className="task-list">

          {tasks.map(task => (
            <div className="task" key={task.id}>

              <label className={task.completed ? 'completed' : ''}>

                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                />

                {task.title}

              </label>

              <button
                className="delete"
                onClick={() => deleteTask(task.id)}
              >
                Delete
              </button>

            </div>
          ))}

          {tasks.length === 0 && (
            <p className="empty">
              No tasks yet. Add your first task!
            </p>
          )}

        </div>

      </main>

      <footer>
        <p>Built with React ❤️</p>
      </footer>

    </div>
  );
}

export default App;

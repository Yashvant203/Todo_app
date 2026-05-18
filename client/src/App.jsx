import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [input, setInput] = useState('')

  useEffect(() => {
    fetch('http://localhost:5000/tasks')
      .then(res => res.json())
      .then(data => setTasks(data))
      .catch(err => console.error("Error fetching tasks:", err))
  }, [])

  const addTask = () => {
    if (input.trim()) {
      fetch('http://localhost:5000/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: input })
      })
      .then(res => res.json())
      .then(newTask => {
        setTasks([...tasks, newTask])
      setInput('')
      })
      .catch(err => console.error("Error adding task:", err))
    }
  }

  const toggleComplete = (id) => {
    fetch(`http://localhost:5000/tasks/${id}`, { method: 'PUT' })
      .then(res => res.json())
      .then(updatedTask => {
    setTasks(tasks.map(task =>
          task.id === id ? updatedTask : task
    ))
      })
      .catch(err => console.error("Error updating task:", err))
  }

  const deleteTask = (id) => {
    fetch(`http://localhost:5000/tasks/${id}`, { method: 'DELETE' })
      .then(() => {
    setTasks(tasks.filter(task => task.id !== id))
      })
      .catch(err => console.error("Error deleting task:", err))
  }

  return (
    <div className="app-container">
      <h1>TODO App</h1>
      <div className="input-group">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter a new task..."
          onKeyPress={(e) => e.key === 'Enter' && addTask()}
        />
        <button onClick={addTask}>Add</button>
      </div>
      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            <span
              className={task.completed ? 'completed' : ''}
              onClick={() => toggleComplete(task.id)}
            >
              {task.text}
            </span>
            <button onClick={() => deleteTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App


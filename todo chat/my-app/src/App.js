 import React, { useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);  
  const [input, setInput] = useState("");  

  
  const addTask = () => {
    if (input.trim() !== "") {
      setTasks([...tasks, input]);  
      setInput("");  
    }
  };

  
  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div className="container">
      <div className="box-todo">
       
        <div className="input-box">
          <input
            className="input"
            type="text"
            placeholder="enter a task"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button className="btn" type="button" onClick={addTask}>
            +
          </button>
        </div>
 
        <ul className="task-list">
          {tasks.map((task, index) => (
            <li key={index} className="task-item">
              <span>{task}</span>
              <button
                className="delete-btn"
                onClick={() => deleteTask(index)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;

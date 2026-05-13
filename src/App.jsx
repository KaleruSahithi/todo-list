import React, { useState } from "react";
import "./App.css";

function App() {

  const [task, setTask] = useState("");

  const [todos, setTodos] = useState([
    "wakeup early",
    "study",
    "practice",
    "play",
    "go to sleep"
  ]);

  const [editIndex, setEditIndex] = useState(null);

  const addTodo = () => {

    if(task.trim() === ""){
      alert("Enter Task");
      return;
    }

    setTodos([...todos, task]);

    setTask("");
  };

  const deleteTodo = (index) => {

    const newTodos = todos.filter((item, i) => i !== index);

    setTodos(newTodos);
  };

  const editTodo = (index) => {

    setTask(todos[index]);

    setEditIndex(index);
  };

  const updateTodo = () => {

    if(task.trim() === ""){
      alert("Enter Task");
      return;
    }

    const updatedTodos = [...todos];

    updatedTodos[editIndex] = task;

    setTodos(updatedTodos);

    setTask("");

    setEditIndex(null);
  };

  return (
    <div className="container">

      <div className="card">

        <h1>Todo List</h1>

        <div className="input-box">

          <input
            type="text"
            placeholder="Enter Task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          {
            editIndex === null ?

            <button onClick={addTodo}>Add</button>

            :

            <button onClick={updateTodo}>Update</button>
          }

        </div>

        {
          todos.map((todo, index) => (

            <div className="todo" key={index}>

              <p>{todo}</p>

              <div>

                <button onClick={() => editTodo(index)}>
                  Edit
                </button>

                <button onClick={() => deleteTodo(index)}>
                  Delete
                </button>

              </div>

            </div>

          ))
        }

      </div>

    </div>
  );
}

export default App;
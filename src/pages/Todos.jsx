import React, { useState, useEffect } from "react";
import TodoItem from "../components/TodoItem";

export default function Todos() {
  const [todos, setTodos] = useState([]);
  const [newTask, setNewTask] = useState("");


  useEffect(() => {
    const fetchTodos = async () => {
      const response = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5");
      const data = await response.json();
      setTodos(data);
    };
    fetchTodos();
  }, []);

 
  const addTodo = () => {
    if (!newTask.trim()) return;
    const newTodo = {
      id: Date.now(),
      title: newTask,
      completed: false,
    };
    setTodos([...todos, newTodo]);
    setNewTask("");
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <div>
   
      <div style={{ marginBottom: "15px" }}>
        <input
          type="text"
          value={newTask}
          placeholder="Новая задача"
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button onClick={addTodo}>Добавить</button>
      </div>

      
      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} toggleTodo={toggleTodo} />
        ))}
      </ul>
    </div>
  );
}

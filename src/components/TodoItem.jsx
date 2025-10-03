import React from "react";

export default function TodoItem({ todo, toggleTodo }) {
  return (
    <li style={{ marginBottom: "10px" }}>
      <label>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
        />
        <span style={{ textDecoration: todo.completed ? "line-through" : "none", marginLeft: "8px" }}>
          {todo.title}
        </span>
      </label>
    </li>
  );
}

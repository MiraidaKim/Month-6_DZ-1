import React from "react";
import Todos from "./pages/Todos";

export default function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Todo List</h1>
      <Todos />
    </div>
  );
}

import React, { useState } from "react";
import { createTodo } from "../api/todos";

const TodoForm = ({ setTodos }) => {
  const [title, setTitle] = useState("");

  const handleChange = (e) => {
    setTitle(e.target.value);
  };

  const handleAdd = async (e) => {
    e.preventDefault();

    if (title === "") {
      alert("할일을 작성해주세요");
      return;
    }

    const createdTodo = await createTodo({
      id: new Date(),
      title,
      completed: false,
      createdAt: new Date().toISOString(),
    });

    setTodos((prev) => {
      return [...prev, createdTodo];
    });
    setTitle("");
  };

  return (
    <form onSubmit={handleAdd}>
      <input type="text" value={title} onChange={handleChange} />
      <button type="submit">추가</button>
    </form>
  );
};

export default TodoForm;

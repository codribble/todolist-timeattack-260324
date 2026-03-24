import React, { useState } from "react";

const TodoForm = ({ onCreate }) => {
  const [title, setTitle] = useState("");

  const handleChange = (e) => {
    setTitle(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (title.trim() === "") {
      alert("할일을 작성해주세요");
      return;
    }
    onCreate(title.trim());
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" value={title} onChange={handleChange} />
      <button type="submit">추가</button>
    </form>
  );
};

export default TodoForm;

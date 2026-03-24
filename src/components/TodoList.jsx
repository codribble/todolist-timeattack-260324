import React from "react";
import TodoItem from "./TodoItem";
import { deleteTodo, updateTodo } from "../api/todos";
import styles from "../App.module.css";

const TodoList = ({ title, todos, setTodos }) => {
  const handleToggle = async (todo) => {
    // await fetch(`http://localhost:3000/todos/${todo.id}`, {
    //   method: "PATCH",
    //   headers: {
    //     "Content-Type": "application/json",
    //   },
    //   body: JSON.stringify({
    //     ...todo,
    //     completed: !todo.completed,
    //     completedAt: new Date(),
    //   }),
    // });

    await updateTodo({
      ...todo,
      completed: !todo.completed,
    });

    setTodos((prev) => {
      return prev.map((p) => {
        if (p.id === todo.id) {
          return { ...p, completed: !todo.completed };
        } else {
          return p;
        }
      });
    });
  };

  const handleDelete = async (id) => {
    await deleteTodo(id);

    setTodos((prev) => {
      return prev.filter((p) => p.id !== id);
    });
  };

  return (
    <section className={styles.todoWrap}>
      <h2>{title} 목록</h2>

      <ul className={styles.todoList}>
        {todos.map((todo) => {
          return (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          );
        })}
      </ul>
    </section>
  );
};

export default TodoList;

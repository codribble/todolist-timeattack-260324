import React from "react";
import TodoItem from "./TodoItem";
import styles from "../App.module.css";

const TodoList = ({ title, todos, onToggle, onDelete }) => {
  return (
    <section className={styles.todoWrap}>
      <h2>{title} 목록</h2>

      <ul className={styles.todoList}>
        {todos.map((todo) => {
          return (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          );
        })}
      </ul>
    </section>
  );
};

export default TodoList;

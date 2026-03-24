import React from "react";
import styles from "../App.module.css";

const TodoItem = ({ todo, onToggle, onDelete }) => {
  return (
    <li className={styles.todoItem}>
      <div>
        <p className={todo.completed ? styles.completed : ""}>{todo.title}</p>
        <p
          className={`${styles.date} ${todo.completed ? styles.completed : ""}`}
        >
          {new Date(todo.createdAt).toLocaleString()}
        </p>
      </div>
      <div className={styles.todoActions}>
        <button
          onClick={() => {
            onToggle(todo);
          }}
        >
          {todo.completed ? "취소" : "완료"}
        </button>
        <button
          onClick={() => {
            onDelete(todo.id);
          }}
        >
          삭제
        </button>
      </div>
    </li>
  );
};

export default TodoItem;

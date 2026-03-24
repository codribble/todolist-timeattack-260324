import { useEffect, useState } from "react";
import "./App.css";
import TodoForm from "./components/TodoForm";
import { createTodo, deleteTodo, getTodos, updateTodo } from "./api/todos";
import TodoList from "./components/TodoList";
import styles from "./App.module.css";

function App() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    const fetchTodos = async () => {
      const data = await getTodos();

      setTodos(data);
    };

    fetchTodos();
  }, []);

  const handleCreate = async (title) => {
    const createdTodo = await createTodo({
      id: new Date(),
      title,
      completed: false,
      createdAt: new Date().toISOString(),
    });

    setTodos((prev) => {
      return [...prev, createdTodo];
    });
  };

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
      return prev.map((p) =>
        p.id === todo.id ? { ...p, completed: !todo.completed } : p,
      );
    });
  };

  const handleDelete = async (id) => {
    await deleteTodo(id);

    setTodos((prev) => {
      return prev.filter((p) => p.id !== id);
    });
  };

  return (
    <>
      <h1>Todo List</h1>

      <TodoForm onCreate={handleCreate} />

      <div className={styles.container}>
        <TodoList
          title="할일"
          todos={todos.filter((todo) => !todo.completed)}
          onToggle={handleToggle}
          onDelete={handleDelete}
        />

        <TodoList
          title="완료"
          todos={todos.filter((todo) => todo.completed)}
          onToggle={handleToggle}
          onDelete={handleDelete}
        />
      </div>
    </>
  );
}

export default App;

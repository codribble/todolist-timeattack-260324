import { useEffect, useState } from "react";
import "./App.css";
import TodoForm from "./components/TodoForm";
import { getTodos } from "./api/todos";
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

  return (
    <>
      <h1>Todo List</h1>

      <TodoForm setTodos={setTodos} />

      <div className={styles.container}>
        <TodoList
          title="할일"
          todos={todos.filter((todo) => !todo.completed)}
          setTodos={setTodos}
        />

        <TodoList
          title="완료"
          todos={todos.filter((todo) => todo.completed)}
          setTodos={setTodos}
        />
      </div>
    </>
  );
}

export default App;

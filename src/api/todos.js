const API_URL = "http://localhost:3000";

export const getTodos = async () => {
  const res = await fetch(`${API_URL}/todos`);
  if (!res.ok) {
    console.error(`에러발생: ${res.status} ${res.statusText}`);
    throw new Error(`${res.statusText}`);
  }
  const data = await res.json();

  return data;
};

export const createTodo = async (todo) => {
  const res = await fetch(`${API_URL}/todos`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(todo),
  });
  if (!res.ok) {
    console.error(`에러발생: ${res.status} ${res.statusText}`);
    throw new Error(`${res.statusText}`);
  }
  const data = await res.json();

  return data;
};

export const deleteTodo = async (id) => {
  const res = await fetch(`${API_URL}/todos/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) {
    console.error(`에러발생: ${res.status} ${res.statusText}`);
    throw new Error(`${res.statusText}`);
  }
  const data = await res.json();

  return data; // get, create 말고는 return 할 필요가 있나...?
};

export const updateTodo = async (todo) => {
  const res = await fetch(`${API_URL}/todos/${todo.id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(todo),
  });
  if (!res.ok) {
    console.error(`에러발생: ${res.status} ${res.statusText}`);
    throw new Error(`${res.statusText}`);
  }
  const data = await res.json();

  return data; // get, create 말고는 return 할 필요가 있나...?
};

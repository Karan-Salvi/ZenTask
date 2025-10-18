import { useCallback, useEffect, useState } from "react";

export interface Todo {
  _id?: string;
  title: string;
  completed: boolean;
}

const API_URL = "http://localhost:5000/api/todos"; // change when deploying

export const useTodos = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch all todos
  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      const data = await res.json();
      setTodos(data);
    } catch (err) {
      setError("Failed to fetch todos");
    } finally {
      setLoading(false);
    }
  }, []);

  // Add new todo
  const addTodo = useCallback(async (title: string) => {
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      });
      const data = await res.json();
      setTodos((prev) => [...prev, data]);
    } catch (err) {
      setError("Failed to add todo");
    }
  }, []);

  // Toggle todo completion
  const toggleTodo = useCallback(async (id: string, completed: boolean) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !completed }),
      });
      const updated = await res.json();
      setTodos((prev) =>
        prev.map((todo) => (todo._id === id ? updated : todo))
      );
    } catch (err) {
      setError("Failed to update todo");
    }
  }, []);

  // Delete todo
  const deleteTodo = useCallback(async (id: string) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      setTodos((prev) => prev.filter((todo) => todo._id !== id));
    } catch (err) {
      setError("Failed to delete todo");
    }
  }, []);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  return { todos, loading, error, addTodo, toggleTodo, deleteTodo, fetchTodos };
};

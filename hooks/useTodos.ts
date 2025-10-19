import { useCallback, useEffect, useState } from "react";

export interface Todo {
  _id?: string;
  title: string;
  completed: boolean;
}

const API_URL = "http://<YOUR_IP_FOR_LOCAL_DEVELOPMENT>:5000/api/todos"; // Replace with your local IP or deployed URL

export const useTodos = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState<number>(0);

  // --- Fetch all todos ---
  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error("Failed to fetch todos");
      const data = await res.json();
      setTodos(data);
    } catch (err) {
      setError("Failed to fetch todos");
    } finally {
      setLoading(false);
    }
  }, []);

  // --- Add new todo ---
  const addTodo = useCallback(async (title: string) => {
    if (!title.trim()) return;

    const tempTodo: Todo = {
      _id: `temp-${Date.now()}`,
      title,
      completed: false,
    };
    setTodos((prev) => [tempTodo, ...prev]);

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      });
      if (!res.ok) throw new Error("Failed to add todo");
      const newTodo = await res.json();

      // Replace temp with real todo
      setTodos((prev) =>
        prev.map((t) => (t._id === tempTodo._id ? newTodo : t))
      );
    } catch (err) {
      setError("Failed to add todo");
      setTodos((prev) => prev.filter((t) => t._id !== tempTodo._id));
    } finally {
      setRefreshKey((k) => k + 1);
    }
  }, []);

  // --- Edit todo (title) ---
  const editTodo = useCallback(
    async (id: string, newTitle: string) => {
      if (!newTitle.trim()) return;

      // Optimistic update
      setTodos((prev) =>
        prev.map((todo) =>
          todo._id === id ? { ...todo, title: newTitle } : todo
        )
      );

      try {
        const res = await fetch(`${API_URL}/${id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title: newTitle }),
        });
        if (!res.ok) throw new Error("Failed to edit todo");

        const updated = await res.json();
        setTodos((prev) =>
          prev.map((todo) => (todo._id === id ? updated : todo))
        );
      } catch (err) {
        setError("Failed to edit todo");
        fetchTodos(); // rollback if failed
      }
    },
    [fetchTodos]
  );

  // --- Toggle todo ---
  const toggleTodo = useCallback(async (id: string, completed: boolean) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo._id === id ? { ...todo, completed: !completed } : todo
      )
    );

    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !completed }),
      });
      if (!res.ok) throw new Error("Failed to toggle todo");
    } catch (err) {
      setError("Failed to toggle todo");
      setTodos((prev) =>
        prev.map((todo) => (todo._id === id ? { ...todo, completed } : todo))
      );
    } finally {
      setRefreshKey((k) => k + 1);
    }
  }, []);

  // --- Delete todo ---
  const deleteTodo = useCallback(
    async (id: string) => {
      const removed = todos.find((t) => t._id === id);
      setTodos((prev) => prev.filter((t) => t._id !== id));

      try {
        const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
        if (!res.ok) throw new Error("Failed to delete todo");
      } catch (err) {
        setError("Failed to delete todo");
        if (removed) setTodos((prev) => [...prev, removed]);
      } finally {
        setRefreshKey((k) => k + 1);
      }
    },
    [todos]
  );

  // --- Auto refresh on change ---
  useEffect(() => {
    fetchTodos();
  }, [fetchTodos, refreshKey]);

  return {
    todos,
    loading,
    error,
    addTodo,
    editTodo,
    toggleTodo,
    deleteTodo,
    fetchTodos,
  };
};

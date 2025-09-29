import { useEffect, useState } from "react";
import React from "react";
import type { Todo } from "../types/todo.type";
import { TodoService } from "../services/todo.service";
import TodoForm from "../module/TodoForm";

function HomePage() {
  // TODO theme hook
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  const loadTodos = async () => {
    try {
      setIsLoading(true);
      const todosRetrieved = await TodoService.getAllTodos();
      setTodos(todosRetrieved);
    } catch (error) {
      console.log("Error loading todo", error);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    loadTodos();
  }, []);
  return (
    <>
      <div></div>
      <TodoForm />
      <div></div>
    </>
  );
}

export default HomePage;

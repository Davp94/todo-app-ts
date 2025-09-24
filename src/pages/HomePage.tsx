import { useEffect, useState } from "react";
import "./App.css";
import React from "react";
import type { Todo } from "../types/todo.type";
import { TodoService } from "../services/todo.service";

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
      <div></div>
    </>
  );
}

export default HomePage;

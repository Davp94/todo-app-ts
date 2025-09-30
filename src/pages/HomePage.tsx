import { useEffect, useState } from "react";
import React from "react";
import type { Todo } from "../types/todo.type";
import { TodoService } from "../services/todo.service";
import TodoForm from "../module/TodoForm";
import { useTheme } from "../hooks/useTheme";
import TodoItem from "../module/TodoItem";

function HomePage() {
  const { theme } = useTheme();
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

  const handleAddTodo = async (title: string) => {
    try {
      const newTodo = await TodoService.createTodo(title);
      setTodos(state => [...state, newTodo ])
    } catch (error) {
      console.log('Error añadiendo todo', error);
    }
  }

  const handleToggleTodo = async (id: number) => {
    try {
      const todo = todos.find(t=>t.id === id);
      if(todo) {
        const updatedTodo = await TodoService.updateTodo(id, todo.title, !todo.completed);
        setTodos(state => state.map(t => t.id === id ? updatedTodo : t))
      }
    } catch (error) {
      console.log('Error toggling todo', error);
    }
  };

  const handleDeleteTodo = async (id: number) => {
    try {
      const todo = todos.find(t=>t.id === id);
      if(todo){
        await TodoService.deleteTodo(id);
      }
    } catch (error) {
      console.log('Error deleting todo', error);
    }
  };

  const filterTodos = todos.filter(todo => {
    switch (filter) {
      case 'active':
        return !todo.completed;
      case 'completed':
        return todo.completed;
      default: 
        return true;  
    }
  });

  useEffect(() => {
    loadTodos();
  }, []);

  return (
    <>
      <div></div>
      <TodoForm onAdd={handleAddTodo} isLoading={isLoading}/> 
      {todos.map(todo => {
        <TodoItem key={todo.id} todo={todo} onToggle={handleToggleTodo} onDelete={handleDeleteTodo}/>
      })}
      {JSON.stringify(todos)}
      <div></div>
    </>
  );
}

export default HomePage;

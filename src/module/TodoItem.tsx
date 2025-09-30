import { useState } from "react";
import React from "react";
import type { Todo } from "../types/todo.type";
import { useTheme } from "../hooks/useTheme";
import { Trash2 } from "lucide-react";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}
function TodoItem({ todo, onDelete, onToggle }: TodoItemProps) {
  const { theme } = useTheme();

  return (
    <>
      <li className={`todo-item todo-item--${theme}`}>
        <div className="todo-item__content">
            <input 
            type="checkbox" 
            className="todo-item__checkbox"
            checked={todo.completed} 
            onChange={()=>onToggle(todo.id)} 
            />
            <span className="todo-item__text">{todo.title}</span>
            <small className="todo-item__date">{todo.createdAt}</small>
        </div>
        <button className="todo-item__delete" onClick={() => onDelete(todo.id)}><Trash2/></button>
      </li>
    </>
  );
}

export default TodoItem;

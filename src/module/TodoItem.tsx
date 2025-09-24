import { useState } from "react";
import "./App.css";
import React from "react";
import type { Todo } from "../types/todo.type";

interface TodoItemProps {
  todo: Todo;
  onDelete: (id: number) => void;
}
function TodoItem({ todo, onDelete }: TodoItemProps) {
  // TODO theme hook
  const [count, setCount] = useState(0);

  return (
    <>
      <li>
        <div>
            <input type="checkbox" checked={todo.completed} />
            <span>{todo.title}</span>
            <small>{todo.createdAt}</small>
        </div>
        <button>delete icon</button>
      </li>
    </>
  );
}

export default TodoItem;

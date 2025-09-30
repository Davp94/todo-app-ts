import { useEffect, useState } from "react";
import React from "react";
import { useTheme } from "../hooks/useTheme";
import { Clock, Plus } from "lucide-react";
import { TodoService } from "../services/todo.service";
import type { Todo } from "../types/todo.type";
interface TodoFormProps {
  onAdd: (title: string) => void;
  isLoading: boolean;
}
function TodoForm({onAdd, isLoagind}: TodoFormProps) {
  const [title, setTitle] = useState("");
  const { theme } = useTheme();

  const handleSubmit = (e:React.FormEvent) => {
    e.preventDefault();
    if(title.trim()){
      onAdd(title.trim())
      setTitle('')
    }
  }

  return (
    <>
      <div className={`todo-form todo-form--${theme}`}>
        <div className="todo-form__group">
            <input type="text"
            className="todo-form__input"
            value={title} 
            onChange={(e)=>setTitle(e.target.value)}
            placeholder="Agrerar nueva tarea ..."
            disabled={false}
            onKeyDown={(e)=>e.key === 'Enter' && handleSubmit(e)}
            />
            <button 
            type="button"
            className="todo-form__submit"
            onClick={handleSubmit}>
              {isLoagind ? <Clock/> : <Plus />}
            </button>
        </div>
      </div>
    </>
  );
}

export default TodoForm;

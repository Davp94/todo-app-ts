import { useEffect, useState } from "react";
import React from "react";
import { useTheme } from "../hooks/useTheme";
import { Plus } from "lucide-react";
import { TodoService } from "../services/todo.service";
import type { Todo } from "../types/todo.type";

function TodoForm() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const { theme } = useTheme();

  const handleSubmit = (e:React.FormEvent) => {
    e.preventDefault();
    if(title.trim()){
      console.log('CREATING TODO')
      TodoService.createTodo(title);
    }
  }

  useEffect(()=>{
    const getTodos = async () => {
      const todos: Todo[] = await TodoService.getAllTodos();
      setTodos(todos);
    }
    getTodos();
  },[])
  return (
    <>
      <div>
        <div>
            <input type="text" 
            value={title} 
            onChange={(e)=>setTitle(e.target.value)}
            placeholder="Agrerar nueva tarea ..."
            disabled={false}
            onKeyDown={(e)=>e.key === 'Enter' && handleSubmit(e)}
            />
            <button 
            type="button"
            onClick={handleSubmit}><Plus/></button>
        </div>
        {JSON.stringify(todos)}
      </div>
    </>
  );
}

export default TodoForm;

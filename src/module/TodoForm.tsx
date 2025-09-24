import { useState } from "react";
import "./App.css";
import React from "react";

function TodoForm() {
  // TODO theme hook
  const [title, setTitle] = useState("");

  return (
    <>
      <div>
        <div>
            <input type="text" />
            <button>Add Icon</button>
        </div>
      </div>
    </>
  );
}

export default TodoForm;

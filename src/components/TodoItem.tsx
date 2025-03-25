// src/components/TodoItem.tsx
import React from "react";

interface TodoItemProps {
  id: number;
  text: string;
  completed: boolean;
  toggleComplete: (id: number) => void;
  removeTodo: (id: number) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({
  id,
  text,
  completed,
  toggleComplete,
  removeTodo,
}) => {
  return (
    <div className="todo-item">
      <input
        type="checkbox"
        checked={completed}
        onChange={() => toggleComplete(id)}
      />
      <span className={completed ? "completed" : ""}>{text}</span>
      <button onClick={() => removeTodo(id)}>Delete</button>
    </div>
  );
};

export default TodoItem;

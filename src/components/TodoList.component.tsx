import { useState } from "react";
import TodoItem from "./TodoItem.component";
import { Todo, TodoStatus } from "@/types/Todo.type";

export default function TodoList({
  todos,
  onReorder,
}: {
  todos: Todo[];
  onReorder: (list: Todo[]) => void;
}) {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [filter, setFilter] = useState<TodoStatus>("all");

  const filteredTodos = todos.filter((todo) => {
    if (filter === "completed") return todo.completed;
    if (filter === "incomplete") return !todo.completed;
    return true;
  });

  const handleDragStart = (
    e: React.DragEvent<HTMLLIElement>,
    index: number
  ) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDrop = (e: React.DragEvent<HTMLLIElement>, index: number) => {
    if (draggedIndex === null) return;
    const updated = [...todos];
    const [moved] = updated.splice(draggedIndex, 1);
    updated.splice(index, 0, moved);
    onReorder(updated);
    setDraggedIndex(null);
  };

  return (
    <ul className="mt-4">
      <div className="flex gap-2 mb-4">
        {["all", "completed", "incomplete"].map((status) => (
          <button
            key={status}
            className={`px-3 py-1 rounded ${
              filter === status ? "bg-blue-500 text-white" : "bg-gray-200"
            }`}
            onClick={() => setFilter(status as TodoStatus)}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>
      {filteredTodos.map((todo, idx) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          index={idx}
          handleDragStart={handleDragStart}
          handleDrop={handleDrop}
        />
      ))}
    </ul>
  );
}

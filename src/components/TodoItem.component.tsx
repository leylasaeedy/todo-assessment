import { useDispatch } from "react-redux";
import { toggleTodo, deleteTodo } from "@/store/todosSlice";
import { Todo } from "@/types/Todo.type";
import { useDeleteTodoMutation, useToggleTodoMutation } from "@/lib/api";
import toast from "react-hot-toast";

export default function TodoItem({
  todo,
  index,
  handleDragStart,
  handleDrop,
}: {
  todo: Todo;
  index: number;
  handleDragStart: (e: React.DragEvent<HTMLLIElement>, index: number) => void;
  handleDrop: (e: React.DragEvent<HTMLLIElement>, index: number) => void;
}) {
  const dispatch = useDispatch();
  const { mutateAsync: deleteAsync } = useDeleteTodoMutation();
  const { mutateAsync: toggleAsync } = useToggleTodoMutation();

  const handleDelete = async () => {
    if (window.confirm("Delete this todo?")) {
      deleteAsync(todo.id)
        .then(() => dispatch(deleteTodo(todo.id)))
        .catch((error) => {
          toast.error(error.message);
        });
    }
  };
  const handleToggle = async () => {
    toggleAsync({ id: todo.id, completed: !todo.completed })
      .then(() => dispatch(toggleTodo(todo.id)))
      .catch((error) => {
        toast.error(error.message);
      });
  };

  return (
    <li
      draggable
      onDragStart={(e) => handleDragStart(e, index)}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => handleDrop(e, index)}
      className="flex justify-between items-center p-3 mb-4 bg-gray-50 border rounded-lg shadow-sm cursor-move hover:bg-gray-100"
    >
      <div onClick={handleToggle} className="flex-1 cursor-pointer">
        <p
          className={`font-medium ${
            todo.completed ? "line-through text-gray-500" : "text-gray-800"
          }`}
        >
          {todo.todo}
        </p>
        <span
          className={`text-xs px-2 py-1 rounded-full ${
            todo.completed
              ? "bg-green-100 text-green-700"
              : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {todo.completed ? "Completed" : "Incomplete"}
        </span>
      </div>
      <button
        onClick={handleDelete}
        className="ml-3 text-red-500 hover:text-red-700 text-sm"
      >
        ✕
      </button>
    </li>
  );
}

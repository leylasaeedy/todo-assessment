import { useState } from "react";
import { z } from "zod";
import { useDispatch } from "react-redux";
import { addTodo } from "@/store/todosSlice";
import { useAddTodoMutation } from "@/lib/api";
import toast from "react-hot-toast";

const schema = z.object({
  todo: z.string().min(1, "Title is required"),
});

export default function TodoForm() {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const { mutateAsync } = useAddTodoMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse({ todo: value });
    if (!result.success) {
      setError(result.error.message);
      return;
    }
    mutateAsync({
      todo: value,
      completed: false,
      userId: 1,
    })
      .then((newTodo) => {
        dispatch(addTodo(newTodo));
        setValue("");
        setError("");
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  return (
    <form onSubmit={handleSubmit} className="flex mb-4 gap-2">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="flex-1 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        placeholder="Add a new task..."
      />
      <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 rounded-lg shadow">
        Add
      </button>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </form>
  );
}

import { useMutation } from "@tanstack/react-query";
import { API_URL } from "./api.constants";
import { Todo } from "@/types/Todo.type";

export const useDeleteTodoMutation = () =>
  useMutation({
    mutationFn: async (id: number) => {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete todo on server");
      return (await res.json()) as { id: number };
    },
  });

export const useAddTodoMutation = () =>
  useMutation({
    mutationFn: async (todo: Omit<Todo, "id"> & { userId: number }) => {
      const res = await fetch(`${API_URL}/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(todo),
      });
      if (!res.ok) throw new Error("Failed to add todo on server");
      return (await res.json()) as Todo;
    },
  });

export const useToggleTodoMutation = () => {
  return useMutation({
    mutationFn: async ({
      id,
      completed,
    }: {
      id: number;
      completed: boolean;
    }) => {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed }),
      });
      if (!res.ok) throw new Error("Failed to toggle todo on server");
      return (await res.json()) as Todo;
    },
  });
};

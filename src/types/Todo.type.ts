export interface Todo {
  id: number;
  todo: string;
  completed: boolean;
}

export type TodoStatus = "all" | "completed" | "incomplete";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { setTodos, reorderTodos } from "@/store/todosSlice";
import TodoForm from "@/components/TodoForm.component";
import TodoList from "@/components/TodoList.component";
import { useTodos } from "@/lib/api";

export default function Home() {
  const dispatch = useDispatch();
  const todos = useSelector((state: RootState) => state.items);

  const { data } = useTodos(!todos);

  useEffect(() => {
    if (data) dispatch(setTodos(data));
  }, [data, dispatch, todos]);

  return (
    <div className="max-w-md mx-auto mt-10 p-4 bg-white rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Todo App</h1>
      <TodoForm />
      <TodoList
        todos={todos}
        onReorder={(list) => dispatch(reorderTodos(list))}
      />
    </div>
  );
}

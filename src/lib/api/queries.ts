import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "./keys";
import { API_URL } from "./api.constants";

export const useTodos = (enabled: boolean) =>
  useQuery({
    queryKey: queryKeys.todos,
    queryFn: async () => {
      const res = await fetch(API_URL);
      const json = await res.json();
      return json.todos;
    },
    enabled,
  });

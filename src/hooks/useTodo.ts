import { useState } from "react";
import type { NewTodoType } from "../components/todo/Todo";

export const useTodo = () => {
  const [todos, setTodos] = useState<NewTodoType[]>([]);

  const addNewTodo = (janyTapshirma: NewTodoType) => {
    setTodos((prevState) => [...prevState, janyTapshirma]);
  };
  return {
    todos: todos,
    kowuu: addNewTodo,
  };
};

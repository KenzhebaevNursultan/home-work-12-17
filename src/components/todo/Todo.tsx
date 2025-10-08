import { useTodo } from "../../hooks/useTodo";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";

export interface NewTodoType {
  title: string;
  date: Date | null;
  id: string;
}

function Todo() {
  const { todos, kowuu } = useTodo();
  const addNewTodo = (params: NewTodoType) => {
    kowuu(params);
  };
  return (
    <div>
      <TodoForm onSubmit={addNewTodo} />
      <TodoList todos={todos} />
    </div>
  );
}

export default Todo;

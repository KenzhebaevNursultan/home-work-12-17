import type { NewTodoType } from "./Todo";
import TodoItem from "./TodoItem";
interface TodoListProps {
  todos: NewTodoType[];
}

function TodoList({ todos }: TodoListProps) {
  return (
    <ul>
      {todos.map((el) => {
        return <TodoItem key={el.id} {...el} />;
      })}
    </ul>
  );
}

export default TodoList;

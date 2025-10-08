import type { NewTodoType } from "./Todo";

function TodoItem({ title, date }: NewTodoType) {
  return (
    <li>
      <span>{title}</span> //{" "}
      <span>{date ? date.toDateString() : "data jok"}</span>
    </li>
  );
}

export default TodoItem;

import { useState } from "react";
import Button from "../UI/Button";
import type { NewTodoType } from "./Todo";

interface TodoFormProps {
  onSubmit: (params: NewTodoType) => void;
}

function TodoForm({ onSubmit }: TodoFormProps) {
  const [value, setValue] = useState<string>("");
  const [date, setDate] = useState<Date | null>(null);

  function onSubmitHandler(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (date !== null && !value) return;
    const janyZadacha = {
      title: value,
      date: date,
      id: crypto.randomUUID(),
    };
    onSubmit(janyZadacha);
  }
  return (
    <form onSubmit={onSubmitHandler}>
      <input
        onChange={(e) => setValue(e.target.value)}
        type="text"
        placeholder="Жаны тапшырма кош..."
      />
      <br />
      <input type="date" onChange={(e) => setDate(new Date(e.target.value))} />
      <div>
        <Button type="submit" variant="gok">
          Кошуу
        </Button>
      </div>
    </form>
  );
}
export default TodoForm;

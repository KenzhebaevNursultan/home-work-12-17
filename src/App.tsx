import { Header } from "./components/Header";
import Section from "./components/Section";
import Todo from "./components/todo/Todo";

function App() {
  return (
    <div className="p-5">
      <Header />
      <Section />
      <Todo />
    </div>
  );
}

export default App;

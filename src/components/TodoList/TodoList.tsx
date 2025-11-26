import style from "./style.module.scss";
import Play from "../../assets/Play.svg?react";
import { useState } from "react";
import type { Time } from "../../types/Time";
import Todo from "../Todo/Todo";
import TodoCompleted from "../TodoCompleted/TodoCompleted";
import { useTypedSelector } from "../../redux/hooks/redux";

export interface Todo {
  id: string;
  title: string;
  isCompleted: boolean;
  createdAt: Date;
  completedAt?: Date;
  duration?: Time;
}

export default function TodoList() {
  const [value, setValue] = useState("");
  const [todos, setTodos] = useState<Todo[]>([]);
  const completedTodos = useTypedSelector(state => state.todos.todoList);
  const handlePlay = () => {
    if (value.trim()) {
      const newTodo: Todo = {
        id: crypto.randomUUID(),
        title: value,
        isCompleted: false,
        createdAt: new Date(),
      };
      setTodos((prev) => [newTodo, ...prev]);
      setValue("");
    }
  };
  return (
    <section className={style.wrapper}>
      <div className={style.top}>
        <input
          value={value}
          onChange={({ target: { value } }) => setValue(value)}
          className={style.input}
          type="text"
        />
        <button onClick={handlePlay} className={style.play}>
          <Play width="35" height="35" color="lightgray" />
        </button>
      </div>
      {todos.length > 0 || completedTodos.length > 0 ? (
        <ul className={style.todos}>
          {todos.map((todo) => (
            <Todo
              setTodos={setTodos}
              createdAt={todo.createdAt}
              title={todo.title}
              key={todo.id}
              id={todo.id}
              isCompleted={todo.isCompleted}
              completedAt={todo.completedAt}
            />
          ))}
          {completedTodos.map((todo) => (
            <Todo
              setTodos={setTodos}
              createdAt={todo.createdAt}
              title={todo.title}
              key={todo.id}
              id={todo.id}
              isCompleted={todo.isCompleted}
              completedAt={todo.completedAt}
              duration={todo.duration}
            />
          ))}
        </ul>
      ) : (
        <h3>Нет задач</h3>
      )}
      <TodoCompleted />
    </section>
  );
}

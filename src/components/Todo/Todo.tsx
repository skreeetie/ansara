import { useTimer } from "../../hooks/useTimer";
import style from "./style.module.scss";
import Square from "../../assets/Square.svg?react";
import type { Todo } from "../TodoList/TodoList";
import { useTypedDispatcher } from "../../redux/hooks/redux";
import { addTodo } from "../../redux/reducers/todoSlice";
import type { Time } from "../../types/Time";

interface TodoProps {
  title: string;
  createdAt: Date;
  setTodos?: React.Dispatch<React.SetStateAction<Todo[]>>;
  id: string;
  isCompleted?: boolean;
  completedAt?: Date;
  duration?: Time;
}

export default function Todo({
  title,
  createdAt,
  setTodos,
  id,
  isCompleted,
  completedAt,
  duration,
}: TodoProps) {
  const needToRun = duration ? false : true;
  const { time, setIsRunning } = useTimer(needToRun);
  const dispatch = useTypedDispatcher();
  const handleStop = () => {
    setIsRunning(false);
    const completedTodo: Todo = {
      id,
      title,
      createdAt,
      isCompleted: true,
      completedAt: new Date(),
      duration: time,
    };
    if (setTodos) {
      setTodos((prev) => {
        const newTodos = [...prev].filter((todo) => todo.id !== id);
        return [...newTodos];
      });
    }
    dispatch(addTodo(completedTodo));
  };
  return (
    <li>
      <div className={style.top}>
        <p>{title}</p>
        <div className={style.right}>
          {!duration ? (
            <p
              className={style.timer}
            >{`${time.hour}ч ${time.min}м ${time.sec}с`}</p>
          ) : (
            <p
              className={style.timer}
            >{`${duration.hour}ч ${duration.min}м ${duration.sec}с`}</p>
          )}
          {!isCompleted && (
            <button onClick={handleStop} className={style.stop}>
              <Square width="20" height="20" color="lightgray" />
            </button>
          )}
        </div>
      </div>
      <p className={style.timestamp}>
        {`${createdAt.getHours() < 10 ? 0 : ""}${createdAt.getHours()}:${
          createdAt.getMinutes() < 10 ? 0 : ""
        }${createdAt.getMinutes()}` +
          (isCompleted && completedAt
            ? ` - ${
                completedAt.getHours() < 10 ? 0 : ""
              }${completedAt.getHours()}:${
                completedAt.getMinutes() < 10 ? 0 : ""
              }${completedAt.getMinutes()}`
            : "")}
      </p>
      <div className={style.divider}></div>
    </li>
  );
}

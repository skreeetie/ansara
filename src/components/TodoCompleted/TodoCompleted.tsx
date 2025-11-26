import { useState } from 'react'
import { useTypedDispatcher, useTypedSelector } from '../../redux/hooks/redux'
import style from './style.module.scss'
import { clearTodos, type TodoCompleted } from '../../redux/reducers/todoSlice';
import Todo from '../Todo/Todo';
import Add from '../../assets/Plus.svg?react'

export default function TodoCompleted() {
  const todoList = useTypedSelector(state => state.todos.todoList)
  const dispatch = useTypedDispatcher();
  const [completedTodos, setCompletedTodos] = useState<TodoCompleted[]>([]);
  const handleAdd = () => {
    setCompletedTodos(prev => [...todoList, ...prev]);
    dispatch(clearTodos());
  }
  return (
    <div>
      <div className={style.wrapper}>
        <h2 className={style.title}>Выполненные задачи</h2>
        <button onClick={handleAdd} className={style.add}><Add color='lightgray' width='20' height='20' /></button>
      </div>
      {completedTodos.length > 0 ? <ul className={style.todos}>
        {completedTodos.map((todo) => (
                    <Todo
                      createdAt={todo.createdAt}
                      title={todo.title}
                      key={todo.id}
                      id={todo.id}
                      isCompleted={todo.isCompleted}
                      completedAt={todo.completedAt}
                      duration={todo.duration}
                    />
                  ))}
      </ul> : <p>Нет выолненных задач</p>}
    </div>
  )
}
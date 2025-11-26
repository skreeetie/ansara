import { createSlice } from "@reduxjs/toolkit";
import type { Time } from "../../types/Time";

export interface TodoCompleted {
  id: string;
  title: string;
  isCompleted: boolean;
  createdAt: Date;
  completedAt: Date;
  duration: Time;
}

interface TodoSlice {
  todoList: TodoCompleted[];
}

const initialState: TodoSlice = {
  todoList: []
}

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.todoList = [action.payload, ...state.todoList];
    },
    clearTodos: (state) => {
      state.todoList = [];
    }
  }
})

export const {addTodo, clearTodos} = todoSlice.actions;
export default todoSlice.reducer;
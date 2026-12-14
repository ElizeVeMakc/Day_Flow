import { createSlice } from "@reduxjs/toolkit";
import { taskList } from "../types";
// ITask понадобится, когда типизируем state построже

const tasksSlice = createSlice({
  name: "tasks",          // имя отсека
  initialState: taskList, // стартовый массив задач
  reducers: {
    // пока пусто — сюда потом addTask, deleteTask...
    addTask: (state, action) => {
      state.push(action.payload);
    },

    deleteTask: (state, action) => {
      return state.filter((task) => task.id !== action.payload);
    },

    toggleComplete: (state, action) => {const task = state.find((task) => task.id === action.payload);
      if (task) {
        task.isCompleted = !task.isCompleted;
      }
    },
    
    editTask: (state, action) => { 
      const task = state.find((task) => task.id === action.payload.id);
      if (task) {
        task.title = action.payload.title;
      }
  },}

});

export const { addTask, deleteTask, toggleComplete , editTask} = tasksSlice.actions;
export default tasksSlice.reducer;
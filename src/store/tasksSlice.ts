import { createSlice } from "@reduxjs/toolkit";
import { ITask, taskList } from "../types";
// ITask понадобится, когда типизируем state построже
import { PayloadAction } from "@reduxjs/toolkit";

const loadTasks =() => {
  const tasks = localStorage.getItem("day-flow-tasks");
  if (tasks) {
    try {
      const parsedTasks = JSON.parse(tasks) as ITask[];
      return parsedTasks;
    } catch (error) {
      console.error("Error parsing tasks from localStorage:", error);
      return taskList;
    }
  }
  return taskList;
};

const tasksSlice = createSlice({
  name: "tasks",          // имя отсека
  initialState: loadTasks(), // стартовый массив задач
  reducers: {
    addTask: (state, action: PayloadAction<ITask>) => {
      state.push(action.payload);
    },

    deleteTask: (state, action: PayloadAction<number>) => {
      return state.filter((task) => task.id !== action.payload);
    },

    toggleComplete: (state, action: PayloadAction<number>) => {const task = state.find((task) => task.id === action.payload);
      if (task) {
        task.isCompleted = !task.isCompleted;
      }
    },
    
    editTask: (state, action: PayloadAction<{ id: number; title: string }>) => { 
      const task = state.find((task) => task.id === action.payload.id);
      if (task) {
        task.title = action.payload.title;
      }
  },}

});

export const { addTask, deleteTask, toggleComplete , editTask} = tasksSlice.actions;
export default tasksSlice.reducer;
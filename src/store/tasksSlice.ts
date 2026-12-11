import { createSlice } from "@reduxjs/toolkit";
import { taskList } from "../types";
// ITask понадобится, когда типизируем state построже

const tasksSlice = createSlice({
  name: "tasks",          // имя отсека
  initialState: taskList, // стартовый массив задач
  reducers: {
    // пока пусто — сюда потом addTask, deleteTask...
  },
});

export default tasksSlice.reducer;
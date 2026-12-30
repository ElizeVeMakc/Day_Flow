"use client";

import { useState } from "react";
import { ITask } from "../types";

const AddTask = ({
  tasks,
  setTasks,
  selectedDate,
}: {
  tasks: ITask[];
  setTasks: (date: ITask[]) => void;
  selectedDate: string;
}) => {
  const [taskTitle, setTaskTitle] = useState("");

  const HandlleAddTask = (): void => {
    if (taskTitle.trim() === "") return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        title: taskTitle,
        date: selectedDate,
        isCompleted: false,
        repeat: "none",
        category: "личное",
      },
    ]);
    setTaskTitle("");
  };

  const HandlleChangeDate = (e: string) => {
    setTaskTitle(e);
  };

  return (
    <div>
      <input
        type="text"
        value={taskTitle}
        onChange={(e) => HandlleChangeDate(e.target.value)}
      />
      <button onClick={HandlleAddTask}>Добавить задачу +</button>
    </div>
  );
};
export default AddTask;

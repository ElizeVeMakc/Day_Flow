"use client";

import { useState } from "react";

const AddTask = ({
  tasks,
  setTasks,
  selectedDate,
}: {
  tasks: {
    id: number;
    title: string;
    date: string;
    isCompleted: boolean;
  }[];
  setTasks: (date: {
    id: number;
    title: string;
    date: string;
    isCompleted: boolean;
  }) => void;
  selectedDate: string;
}) => {
  const [state, setstate] = useState("");

  const HandlleAddTask = (): void => {
    setTasks: (date: {
      id: number;
      title: string;
      date: string;
      isCompleted: boolean;
    }) => void
  };

  const HandlleChangeDate = (e: string) => {
    setstate(e);
  };

  return (
    <div>
      <input
        type="text"
        value={state}
        onChange={(e) => HandlleChangeDate(e.target.value)}
      />
      <button onClick={HandlleAddTask}>Добавить задачу +</button>
    </div>
  );
};
export default AddTask;

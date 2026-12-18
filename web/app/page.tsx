"use client";

import { useState } from "react";
import DayPicker from "./components/DayPicker";
import TasksList from "./components/TasksList";
import AddTask from "./components/AddTask";
import { taskList } from "./data";

const HomePage = () => {
  const [selectedDate, setSelectedDate] = useState<string>("2026-12-17");
  const [tasks, setTasks] = useState(taskList);

  return (
    <div>
      <main>
        <div>
          <h1>Day Flow</h1>

          <DayPicker selectedDate={selectedDate} onChange={setSelectedDate} />
          <TasksList selectedDate={selectedDate} taskList={tasks} />

          <AddTask tasks={tasks} setTasks={setTasks} selectedDate={selectedDate}/>
        </div>
      </main>
    </div>
  );
};

export default HomePage;

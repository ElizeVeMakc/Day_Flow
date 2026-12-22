"use client";

import { useEffect, useState } from "react";
import DayPicker from "./components/DayPicker";
import TasksList from "./components/TasksList";
import AddTask from "./components/AddTask";
import { taskList } from "./data";
import { ITask } from "./types";

const HomePage = () => {
  const [selectedDate, setSelectedDate] = useState<string>("2026-12-17");
  const [tasks, setTasks] = useState(taskList);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("day-flow-tasks");
    if (!saved) return;
    try {
      const parsedTasks = JSON.parse(saved) as ITask[];
      setTasks(parsedTasks);
    } catch (error) {
      console.error("Error parsing tasks from localStorage:", error);
    }
  }, []);

  const handleTaskComplete = (taskId: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, isCompleted: !task.isCompleted } : task,
      ),
    );
  };

  const handleTaskDelete = (deletedTask: ITask) => {
    setTasks(tasks.filter((task) => task.id !== deletedTask.id));
  };

  const handleTaskEdit = (taskId: number, newTitle: string) => {
    if (!newTitle.trim()) return;

    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, title: newTitle.trim() } : task,
      ),
    );
  };

  return (
    <div>
      <main>
        <div>
          <h1>Day Flow</h1>

          <DayPicker selectedDate={selectedDate} onChange={setSelectedDate} />
          <TasksList
            selectedDate={selectedDate}
            taskList={tasks}
            handleTaskComplete={handleTaskComplete}
            handleTaskDelete={handleTaskDelete}
            search={search}
            setSearch={setSearch}
            handleTaskEdit={handleTaskEdit}
          />

          <AddTask
            tasks={tasks}
            setTasks={setTasks}
            selectedDate={selectedDate}
          />
        </div>
      </main>
    </div>
  );
};

export default HomePage;

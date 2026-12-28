"use client";

import { useEffect, useState } from "react";
import DayPicker from "./components/DayPicker";
import TasksList from "./components/TasksList";
import AddTask from "./components/AddTask";
import { taskList } from "./data";
import { getTodayLocal, ITask } from "./types";

const HomePage = () => {
  const [selectedDate, setSelectedDate] = useState<string>("2026-12-17");
  const [tasks, setTasks] = useState(taskList);
  const [search, setSearch] = useState("");
  const [hydrated, setHydrated] = useState(false);

  const [mokLoading, setMokLoading] = useState(true);
  const [mokLoadError, setMokLoadError] = useState(false);

  const handleTimer = () => {
    return setTimeout(() => {
      setMokLoading(false);
    }, 1500);
  };

  useEffect(() => {
    setSelectedDate(getTodayLocal());
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("day-flow-tasks");

    if (!saved) {
      setHydrated(true);
    } else {
      try {
        const parsedTasks = JSON.parse(saved) as ITask[];
        setTasks(parsedTasks);
      } catch (error) {
        console.error("Error parsing tasks from localStorage:", error);
      }
      setHydrated(true);
    }
    const timerId = handleTimer()

    return () => clearTimeout(timerId);
  }, []);

  useEffect(() => {
    if (hydrated === false) return;
    localStorage.setItem("day-flow-tasks", JSON.stringify(tasks));
  }, [tasks, hydrated]);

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

  const handleTryAgain = () => {
    setMokLoadError(false);
    setMokLoading(true);
    handleTimer();
  };

  return (
    <div>
      <main>
        <div>
          <h1 style={{ textAlign: "center" }}>Day Flow</h1>

          <DayPicker
            selectedDate={selectedDate}
            onChange={setSelectedDate}
            getTodayLocal={getTodayLocal}
          />
          {mokLoading ? (
            <div>Загрузка ...</div>
          ) : mokLoadError ? (
            <>
              <p style={{ color: "red" }}>Не получилось загрузить ;(</p>
              <button
                onClick={handleTryAgain}
                style={{ marginTop: "8px", color: "blue" }}
              >
                Попробовать снова
              </button>
            </>
          ) : (
            <div>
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

              <button
                onClick={() => setMokLoadError(true)}
                style={{ marginTop: "20px", color: "red" }}
              >
                Сломать запрос
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default HomePage;

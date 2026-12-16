import "./App.css";

import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  addTask,
  deleteTask,
  toggleComplete,
  editTask,
} from "./store/tasksSlice";

import { ITask, todayUtc } from "./types";
import type { RootState, AppDispatch } from "./store/store";
import TaskItem from "./TaskItem";

const App = () => {
  const dispatch = useDispatch<AppDispatch>();

  const [selectedDate, setSelectedDate] = useState(todayUtc);

  const tasks = useSelector((state: RootState) => state.tasks);

  const [newTitle, setNewTitle] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    localStorage.setItem("day-flow-tasks", JSON.stringify(tasks));
  }, [tasks]);

  const getTasksByDate = (date: string): ITask[] => {
    return tasks
      .filter((task) => task.date === date)
      .filter((task) =>
        task.title.toLowerCase().includes(searchQuery.toLowerCase()),
      );
  };
  const todayTasks = getTasksByDate(selectedDate);

  const handleAddTask = () => {
    if (newTitle.trim() === "") return;

    const newTask: ITask = {
      id: Date.now(),
      title: newTitle,
      date: selectedDate,
      isCompleted: false,
    };
    dispatch(addTask(newTask));
    setNewTitle("");
  };

  const handleDeleteTask = (deleteTaskId: number) =>
    dispatch(deleteTask(deleteTaskId));

  const handleCompleteTask = (taskId: number) => {
    dispatch(toggleComplete(taskId));
  };

  const handleEditTask = (taskId: number, newTxt: string) => {
    dispatch(editTask({ id: taskId, title: newTxt }));
  };

  return (
    <div className="app">
      <h3 className="title">Day Flow</h3>
      <p>Выбранная дата: {selectedDate}</p>
      {/* Поиск по задачам */}
      <div style={{ marginTop: "24px" }}>
        <h3>Поиск по задачам</h3>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <div>Ищем по запросу: {searchQuery}</div>
      </div>

      <input
        type="date"
        value={selectedDate}
        onChange={(e) => setSelectedDate(e.target.value)}
      />

      <div>
        Список задач по выбранной дате:
        {todayTasks.length === 0 ? (
          <p>Нет задач</p>
        ) : (
          <ul>
            {todayTasks.map((task: ITask) => (
              <TaskItem
                key={task.id}
                task={task}
                handleCompleteTask={handleCompleteTask}
                handleDeleteTask={handleDeleteTask}
                handleEditTask={handleEditTask}
                editingId={editingId}
                setEditingId={setEditingId}
              />
            ))}
          </ul>
        )}
      </div>

      <div>
        <div
          style={{ marginTop: "24px", fontSize: "24px", fontWeight: "bold" }}
        >
          Новая задача
        </div>
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Название новой задачи"
        />

        <button style={{ marginRight: "4px" }} onClick={handleAddTask}>
          Добавить задачу
        </button>
      </div>
    </div>
  );
};

export default App;

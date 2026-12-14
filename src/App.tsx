import "./App.css";

import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  addTask,
  deleteTask,
  toggleComplete,
  editTask,
} from "./store/tasksSlice";

import { ITask, taskList, todayUtc } from "./types";
import type { RootState } from "./store/store";

const App = () => {
  const dispatch = useDispatch();

  const [selectedDate, setSelectedDate] = useState(todayUtc);

  const tasks = useSelector((state: RootState) => state?.tasks);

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

  const handleEditTask = (newTxt: string, taskId: number) => {
    dispatch(editTask({ id: taskId, title: newTxt }));
  };

  const taskNameField = (task: {
    id: number;
    title: string;
    date: string;
    isCompleted: boolean;
  }) => {
    const isThisTaskEditing = task?.id === editingId;

    if (!isThisTaskEditing) {
      return <p>{task?.title}</p>;
    }
    if (isThisTaskEditing) {
      return (
        <p>
          <input
            type="text"
            value={task?.title}
            onChange={(e) => handleEditTask(e.target.value, task?.id)}
          />
        </p>
      );
    }
  };

  const handleSearchTask = () => {};

  return (
    <div className="app">
      <h1 className="title">Day Flow</h1>
      <input
        type="date"
        value={selectedDate}
        onChange={(e) => setSelectedDate(e.target.value)}
      />
      <p>Выбранная дата: {selectedDate}</p>

      <div>
        Список задач по выбранной дате:
        <ul>
          {todayTasks.map(
            (task: {
              id: number;
              title: string;
              date: string;
              isCompleted: boolean;
            }) => (
              <li className="task-item" key={task?.id}>
                <div className="task-row">
                  <div className="task-main">
                    <input
                      type="checkbox"
                      checked={task?.isCompleted}
                      onChange={(e) => handleCompleteTask(task?.id)}
                    />
                    {taskNameField(task)}
                  </div>

                  <div className="task-actions">
                    <button
                      onClick={() => {
                        if (task?.id === editingId) {
                          setEditingId(null);
                        } else {
                          setEditingId(task?.id);
                        }
                      }}
                      style={{ marginRight: "4px" }}
                    >
                      {task?.id === editingId ? "Готово" : "Изменить"}
                    </button>
                    <button onClick={() => handleDeleteTask(task?.id)}>
                      Удалить
                    </button>
                  </div>
                </div>
              </li>
            ),
          )}
        </ul>
      </div>

      <input
        type="text"
        value={newTitle}
        onChange={(e) => setNewTitle(e.target.value)}
      />

      <button style={{ marginRight: "4px" }} onClick={handleAddTask}>
        Добавить задачу
      </button>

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
    </div>
  );
};

export default App;

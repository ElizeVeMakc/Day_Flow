import { useState, useEffect } from "react";

import { ITask, taskList, todayUtc } from "./types";

const App = () => {
  const localStorageTaskstr =
    localStorage.getItem("day-flow-tasks") &&
    localStorage.getItem("day-flow-tasks");
  const localStorageTasksArr =
    localStorageTaskstr &&
    typeof localStorageTaskstr === "string" &&
    JSON.parse(localStorageTaskstr);

  const [selectedDate, setSelectedDate] = useState(todayUtc);
  const [tasks, setTasks] = useState<ITask[]>(
    Array.isArray(localStorageTasksArr) && localStorageTasksArr.length > 0
      ? localStorageTasksArr
      : taskList,
  );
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
    setTasks([...tasks, newTask]);
    setNewTitle("");
  };

  const handleDeleteTask = (deleteTaskId: number) => {
    setTasks(tasks.filter((task) => task?.id !== deleteTaskId));
  };

  const handleCompleteTask = (taskId: number) => {
    return setTasks(
      tasks.map((task) => {
        return task?.id === taskId
          ? { ...task, isCompleted: !task?.isCompleted }
          : task;
      }),
    );
  };

  const handleEditTask = (newTxt: string, taskId: number) => {
    return setTasks(
      tasks.map((task) => {
        return task?.id === taskId ? { ...task, title: newTxt } : task;
      }),
    );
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
    <div>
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
              <li key={task?.id}>
                <div>
                  <input
                    type="checkbox"
                    checked={task?.isCompleted}
                    onChange={(e) => handleCompleteTask(task?.id)}
                  />
                  {taskNameField(task)}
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

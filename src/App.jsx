import { useState, useEffect } from "react";

const todayUtc = new Date().toISOString().slice(0, 10);
const taskList = [
  { id: 1, title: "Задача 1", date: "2026-01-01", isCompleted: false },
  { id: 2, title: "Задача 2", date: "2026-01-02", isCompleted: false },
  { id: 3, title: "Задача 3", date: "2026-01-03", isCompleted: false },
  {
    id: 4,
    title: "Задача 4",
    date: todayUtc,
    isCompleted: false,
  },
  {
    id: 5,
    title: "Задача 5",
    date: todayUtc,
    isCompleted: false,
  },
  {
    id: 6,
    title: "Задача 6",
    date: todayUtc,
    isCompleted: true,
  },
];

const App = () => {
  const localStorageTaskstr = localStorage.getItem("day-flow-tasks")
    ? localStorage.getItem("day-flow-tasks")
    : "";
  const localStorageTasksArr = JSON.parse(localStorageTaskstr);
  const [selectedDate, setSelectedDate] = useState(todayUtc);
  const [tasks, setTasks] = useState(
    localStorageTasksArr.length > 0 ? localStorageTasksArr : taskList,
  );
  const [newTitle, setNewTitle] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    localStorage.setItem("day-flow-tasks", JSON.stringify(tasks));
  }, [tasks]);

  const getTasksByDate = (date) => {
    const TasksByDate =
      !!tasks &&
      tasks.length > 0 &&
      tasks
        .filter((task) => task?.date === date)
        .map((task) =>
          task?.title.toLowerCase().includes(searchQuery.toLowerCase())
            ? task
            : null,
        )
        .filter((task) => task !== null);
    return TasksByDate;
  };
  const todayTasks = getTasksByDate(selectedDate);

  const handleAddTask = () => {
    if (newTitle.trim() === "") return;
    const newTask = {
      id: Date.now(),
      title: newTitle,
      date: selectedDate,
      isCompleted: false,
    };
    setTasks([...tasks, newTask]);
    setNewTitle("");
  };

  const handleDeleteTask = (deleteTaskId) => {
    setTasks(tasks.filter((task) => task?.id !== deleteTaskId));
  };

  const handleCompleteTask = (taskId) => {
    return setTasks(
      tasks.map((task) => {
        return task?.id === taskId
          ? { ...task, isCompleted: !task?.isCompleted }
          : task;
      }),
    );
  };

  const handleEditTask = (newTxt, taskId) => {
    return setTasks(
      tasks.map((task) => {
        return task?.id === taskId ? { ...task, title: newTxt } : task;
      }),
    );
  };

  const taskNameField = (task) => {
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
          {todayTasks.map((task) => (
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
          ))}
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

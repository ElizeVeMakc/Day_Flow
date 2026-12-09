import { useState } from "react";

const todayUtc = new Date().toISOString().slice(0, 10);
const taskList = [
  { id: 1, title: "Задача 1", date: "2026-01-01", isCompleted: false },
  { id: 2, title: "Задача 2", date: "2026-01-02", isCompleted: false },
  { id: 3, title: "Задача 3", date: "2026-01-03", isCompleted: false },
  { id: 4, title: "Задача 4", date: "2026-12-09", isCompleted: false },
  { id: 5, title: "Задача 5", date: "2026-12-09", isCompleted: false },
  { id: 6, title: "Задача 6", date: "2026-12-09", isCompleted: false },
];

const App = () => {
  const [selectedDate, setSelectedDate] = useState(todayUtc);

  const [tasks, setTasks] = useState(taskList);
  const getTasksByDate = (date) => {
    return taskList.filter((task) => task.date === date);
  };
  const todayTasks = getTasksByDate(tasks);

  return (
    <div>
      <h1 className="title">Привет! Это Day Flow.</h1>
      <input
        type="date"
        value={selectedDate}
        onChange={(e) => setSelectedDate(e.target.value)}
      />
      <p>Выбранная дата: {selectedDate}</p>

      <div>
        Задача выбранной даты:
        <ul>
          {todayTasks.map((task) => (
            <li key={task.id}>{task.title}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default App;

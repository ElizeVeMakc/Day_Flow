export const today = "2026-12-17";

export const taskList = [
  { id: 1, title: "Задача 1", date: "2026-01-01", isCompleted: false },
  { id: 2, title: "Задача 2", date: "2026-01-02", isCompleted: false },
  { id: 3, title: "Задача 3", date: "2026-01-03", isCompleted: false },
  {
    id: 4,
    title: "Задача 4",
    date: today,
    isCompleted: false,
  },
  {
    id: 5,
    title: "Задача 5",
    date: today,
    isCompleted: false,
  },
  {
    id: 6,
    title: "Задача 6",
    date: today,
    isCompleted: true,
  },
];

const TasksList = ({ selectedDate }: { selectedDate: string }) => {
  const todayTasksList = taskList.filter((task) => task.date === selectedDate);

  return (
    <ul>
      {todayTasksList.length > 0 ? (
        todayTasksList.map((task) => <li key={task.id}>{task.title}</li>)
      ) : (
        <li>Нет задач на эту дату</li>
      )}
    </ul>
  );
};

export default TasksList;

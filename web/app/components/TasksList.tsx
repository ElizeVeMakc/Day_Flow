export const today = "2026-12-17";

const TasksList = ({
  selectedDate,
  taskList,
}: {
  selectedDate: string;
  taskList: {
    id: number;
    title: string;
    date: string;
    isCompleted: boolean;
  };
  [];
}) => {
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

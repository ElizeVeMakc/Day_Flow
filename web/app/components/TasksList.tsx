import { ITask } from "../types";

export const today = "2026-12-17";

const TasksList = ({
  selectedDate,
  taskList,
  handleTaskComplete,
  handleTaskDelete,
}: {
  selectedDate: string;
  taskList: ITask[];
  handleTaskComplete: (taskId: number) => void;
  handleTaskDelete: (deletedTask: ITask) => void;
}) => {
  const todayTasksList = taskList.filter((task) => task.date === selectedDate);

  return (
    <ul>
      {todayTasksList.length > 0 ? (
        todayTasksList.map((task) => (
          <li key={task.id}>
            <input
              type="checkbox"
              checked={task.isCompleted}
              onChange={() => handleTaskComplete(task.id)}
              style={{ marginRight: "4px", marginLeft: "4px" }}
            />
            {task.title}
            <button onClick={() => handleTaskDelete(task)}>Удалить</button>
          </li>
        ))
      ) : (
        <li>Нет задач на эту дату</li>
      )}
    </ul>
  );
};

export default TasksList;

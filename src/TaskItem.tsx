import { ITask } from "./types";

type TaskItemProps = {
  task: ITask;
  handleCompleteTask: (id: number) => void;
  handleDeleteTask: (id: number) => void;
  handleEditTask: (id: number, newTxt: string) => void;
  editingId: number | null;
  setEditingId: (id: number | null) => void;
};

const TaskItem = ({
  task,
  handleCompleteTask,
  handleDeleteTask,
  handleEditTask,
  editingId,
  setEditingId,
}: TaskItemProps) => {
  const taskNameField = (task: ITask) => {
    const isThisTaskEditing = task.id === editingId;

    if (!isThisTaskEditing) {
      return <p>{task.title}</p>;
    }
    if (isThisTaskEditing) {
      return (
        <p>
          <input
            type="text"
            value={task.title}
            onChange={(e) => handleEditTask(task.id, e.target.value)}
          />
        </p>
      );
    }
  };

  return (
    <li className="task-item" key={task.id}>
      <div className="task-row">
        <div className="task-main">
          <input
            type="checkbox"
            checked={task.isCompleted}
            onChange={(e) => handleCompleteTask(task.id)}
          />
          {taskNameField(task)}
        </div>

        <div className="task-actions">
          <button
            onClick={() => {
              if (task.id === editingId) {
                setEditingId(null);
              } else {
                setEditingId(task.id);
              }
            }}
            style={{ marginRight: "4px" }}
          >
            {task.id === editingId ? "Готово" : "Изменить"}
          </button>
          <button onClick={() => handleDeleteTask(task.id)}>Удалить</button>
        </div>
      </div>
    </li>
  );
};

export default TaskItem;

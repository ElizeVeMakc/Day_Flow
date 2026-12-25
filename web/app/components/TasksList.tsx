"use client";

import { useState } from "react";
import { ITask } from "../types";

const TasksList = ({
  selectedDate,
  taskList,
  handleTaskComplete,
  handleTaskDelete,
  search,
  setSearch,
  handleTaskEdit,
}: {
  selectedDate: string;
  taskList: ITask[];
  handleTaskComplete: (taskId: number) => void;
  handleTaskDelete: (deletedTask: ITask) => void;
  search: string;
  setSearch: (search: string) => void;
  handleTaskEdit: (taskId: number, newTitle: string) => void;
}) => {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");

  const tasksForDay = taskList.filter((task) => task.date === selectedDate);

  const tasksTodayearch = tasksForDay.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase()),
  );

  const taskEditing = (task: ITask) => {
    setEditingId(task.id);
    setEditTitle(task.title);
  };

  const handleTasksave = (task: ITask) => {
    handleTaskEdit(task.id, editTitle);
    setEditingId(null);
  };

  const handleTaskCancelEditing = () => {
    setEditingId(null);
  };

  const emptyTasks = () => {
    if (tasksForDay.length === 0) {
      return (
        <li>
          <p>Нет задач на эту дату</p>
        </li>
      );
    }

    return (
      <li>
        <p>Ничего не найдено</p>
      </li>
    );
  };

  return (
    <div>
      <div style={{ marginBottom: "10px" }}>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Поиск"
        />
        <button onClick={() => setSearch("")}>Очистить</button>
      </div>

      <ul>
        {tasksTodayearch.length > 0
          ? tasksTodayearch.map((task) => (
              <li key={task.id}>
                <input
                  type="checkbox"
                  checked={task.isCompleted}
                  onChange={() => handleTaskComplete(task.id)}
                  style={{ marginRight: "4px", marginLeft: "4px" }}
                />

                {editingId === task.id ? (
                  <>
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      style={{ marginRight: "4px", marginLeft: "4px" }}
                    />
                    <button onClick={() => handleTasksave(task)}>
                      Сохранить
                    </button>
                  </>
                ) : (
                  <>
                    <p
                      style={{
                        textDecoration: task.isCompleted
                          ? "line-through"
                          : "none",
                      }}
                    >
                      {task.title}
                    </p>
                    <button onClick={() => taskEditing(task)}>Изменить</button>
                  </>
                )}

                {editingId === task.id ? (
                  <button onClick={() => handleTaskCancelEditing()}>
                    Отменить
                  </button>
                ) : (
                  <button onClick={() => handleTaskDelete(task)}>
                    Удалить
                  </button>
                )}
              </li>
            ))
          : emptyTasks()}
      </ul>
    </div>
  );
};

export default TasksList;

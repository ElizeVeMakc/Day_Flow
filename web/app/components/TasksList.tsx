"use client";

import { useState } from "react";
import { ITask } from "../types";

export const today = "2026-12-17";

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

  const todayTasksList = taskList
    .filter((task) => task.date === selectedDate)
    .filter((task) => task.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Поиск"
      />
      <button onClick={() => setSearch("")}>Очистить</button>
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
              <p
                style={{
                  textDecoration: task.isCompleted ? "line-through" : "none",
                }}
              >
                {task.title}
              </p>
              <button onClick={() => handleTaskEdit(task.id, task.title)}>
                Изменить
              </button>
              <button onClick={() => handleTaskDelete(task)}>Удалить</button>
            </li>
          ))
        ) : (
          <li>Нет задач на эту дату</li>
        )}
      </ul>
    </div>
  );
};

export default TasksList;

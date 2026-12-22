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
                <button onClick={() => handleTaskDelete(task)}>Удалить</button>
              )}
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

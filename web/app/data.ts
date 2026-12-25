import { ITask } from "./types";

export const taskList: ITask[] = [
    { id: 1, title: "Задача 1", date: "2026-01-01", isCompleted: false },
    { id: 2, title: "Задача 2", date: "2026-01-02", isCompleted: false },
    { id: 3, title: "Задача 3", date: "2026-01-03", isCompleted: false },
    {
      id: 4,
      title: "Задача 4 на сеголня",
      date: "2026-12-25",
      isCompleted: false,
    },
    {
      id: 5,
      title: "Задача 5 на сеголня",
      date: "2026-12-25",
      isCompleted: false,
    },
    {
      id: 6,
      title: "Задача 6 на сеголня",
      date: "2026-12-25",
      isCompleted: true,
    },
  ];
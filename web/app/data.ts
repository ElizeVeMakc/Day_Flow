import { ITask } from "./types";

export const taskList: ITask[] = [
  {
    id: 1,
    title: "Погулять 20 минут",
    date: "2026-12-05",
    isCompleted: false,
    category: "здоровье",
    repeat: "none",
    duration: 20,
  },
  {
    id: 2,
    title: "Купить продукты",
    date: "2026-12-15",
    isCompleted: false,
    category: "дом",
    repeat: "weekly",
    duration: 40,
  },
  {
    id: 3,
    title: "Разобрать почту",
    date: "2026-12-30",
    isCompleted: false,
    category: "личное",
    repeat: "daily",
    duration: 15,
  },
  {
    id: 4,
    title: "Позвонить маме",
    date: "2026-12-30",
    isCompleted: false,
    category: "семья",
    repeat: "none",
  },
];
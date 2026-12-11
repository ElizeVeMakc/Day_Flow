export interface ITask {
    id: number;
    title: string;
    date: string;
    isCompleted: boolean;
  };

  export const todayUtc = new Date().toISOString().slice(0, 10);

  export const taskList: ITask[] = [
    { id: 1, title: "Задача 1", date: "2026-01-01", isCompleted: false },
    { id: 2, title: "Задача 2", date: "2026-01-02", isCompleted: false },
    { id: 3, title: "Задача 3", date: "2026-01-03", isCompleted: false },
    {
      id: 4,
      title: "Задача 4",
      date: todayUtc,
      isCompleted: false,
    },
    {
      id: 5,
      title: "Задача 5",
      date: todayUtc,
      isCompleted: false,
    },
    {
      id: 6,
      title: "Задача 6",
      date: todayUtc,
      isCompleted: true,
    },
  ];
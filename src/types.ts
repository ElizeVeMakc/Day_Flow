export interface ITask {
    id: number;
    title: string;
    date: string;
    isCompleted: boolean;
  };

//   export const realtodayUtc {};

  export const realTasks: ITask[] = [
    {
      id: 1,
      title: "Пример",
      date: "2026-12-10",
      isCompleted: false,
    },
  ];
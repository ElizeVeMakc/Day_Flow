export interface ITask { id: number; title: string; date: string; isCompleted: boolean;  category: string; repeat: string, duration?: number}

export function getTodayLocal(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }
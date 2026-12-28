import { getTodayLocal } from "../types";

const CalendarPage = () => {
  return (
    <div>
      <h1>Календарь</h1>
      <p>Текущая дата: {getTodayLocal()}</p>
    </div>
  );
};

export default CalendarPage;

"use client";

import { useEffect, useState } from "react";
import { getTodayLocal } from "../types";

const CalendarPage = () => {
  const [lastDay, setLastDay] = useState("");
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(getTodayLocal());
    const now = new Date();
    const lastDay = new Date(
      now.getFullYear(),
      now.getMonth() + 1,
      0,
    ).getDate();
    setLastDay(lastDay.toString());
  }, []);

  const mountDays = () => {
    const days = [];
    for (let i = 1; i <= Number(lastDay); i++) {
      days.push(i);
    }
    return days.join(", ");
  };

  return (
    <div>
      <h1>Календарь</h1>
      <p>Текущая дата: {today}</p>
      <p>Даты этого месяца: {mountDays()}</p>
    </div>
  );
};

export default CalendarPage;

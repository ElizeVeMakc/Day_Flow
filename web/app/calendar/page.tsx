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

  const mountDaysF = () => {
    const days = [];
    for (let i = 1; i <= Number(lastDay); i++) {
      days.push(i);
    }

    console.log("days >>> ", days);
    return days;
  };

  const mountDaysArray = mountDaysF();

  return (
    <div>
      <h1>Календарь</h1>
      <p>Текущая дата: {today}</p>
      <p>Даты этого месяца: {mountDaysArray.join(", ")}</p>

      {Array.isArray(mountDaysArray) && mountDaysArray.length > 0 ? (
        mountDaysArray.map((day) => <div key={day}>{day}</div>)
      ) : (
        <div>Нет подходящих результатов</div>
      )}
      {/*  <p>Первые 7 дней этого месяца: {mountDays().slice(0, 7)}</p>
      <p>Последние 7 дней этого месяца: {mountDays().slice(-7)}</p>
      <p>Средние 7 дней этого месяца: {mountDays().slice(7, -7)}</p>
      <p>Средние 7 дней этого месяца: {mountDays().slice(7, -7)}</p> */}
    </div>
  );
};

export default CalendarPage;

"use client";

import { useEffect, useState } from "react";
import { getTodayLocal } from "../types";

const CalendarPage = () => {
  const [lastDay, setLastDay] = useState("");
  const [today, setToday] = useState("");
  const [dayOfWeek, setDayOfWeek] = useState("");

  useEffect(() => {
    setToday(getTodayLocal());

    const now = new Date();
    const lastDay = new Date(
      now.getFullYear(),
      now.getMonth() + 1,
      0,
    ).getDate();

    const firstDayMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    setDayOfWeek(firstDayMonth.getDay().toString());

    console.log("firstDayMonth >>> ", firstDayMonth);

    setLastDay(lastDay.toString());
  }, []);

  console.log("dayOfWeek >>> ", dayOfWeek);

  const mountDaysF = () => {
    const days = [];
    for (let i = 1; i <= Number(lastDay); i++) {
      days.push(i);
    }

    return days;
  };

  const mountDaysArray = mountDaysF();
  const emptyCount = (Number(dayOfWeek) + 6) % 7;
  const emptySlots = Array.from({ length: emptyCount }, (_, slot) => slot);

  const daysOfWeek = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

  return (
    <div>
      <h1>Календарь</h1>
      <p>Текущая дата: {today}</p>

      <div style={{ display: "flex", flexWrap: "wrap", width: "700px" }}>
        {}
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", width: "700px" }}>
        {emptySlots.map((slot) => (
          <div
            key={`empty-${slot}`}
            style={{
              width: "100px",
              height: "100px",
              border: "1px solid gray",
            }}
          />
        ))}
        {Array.isArray(mountDaysArray) && mountDaysArray.length > 0 ? (
          mountDaysArray.map((day) => (
            <div
              key={day}
              style={{
                width: "100px",
                height: "100px",
                border: "1px solid gray",
              }}
            >
              {day}
            </div>
          ))
        ) : (
          <div>Нет подходящих результатов</div>
        )}
      </div>

      <p>Первый день недели: {dayOfWeek}</p>
    </div>
  );
};

export default CalendarPage;

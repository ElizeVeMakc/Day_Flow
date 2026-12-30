"use client";

import { useEffect, useState } from "react";
import { getTodayLocal } from "../types";

const CalendarPage = () => {
  const [lastDay, setLastDay] = useState("");
  const [today, setToday] = useState("");
  const [dayOfWeek, setDayOfWeek] = useState("");
  const [dayClick, setDayClick] = useState(0);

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

    setLastDay(lastDay.toString());
  }, []);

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
  const handleClick = (day: number) => {
    setDayClick(day);
  };

  return (
    <div>
      <h1>Календарь</h1>
      <p>Текущая дата: {today}</p>

      <div style={{ display: "flex", flexWrap: "wrap", width: "700px" }}>
        {daysOfWeek.map((dayOfWeek) => (
          <div
            key={dayOfWeek}
            style={{
              width: "100px",
              height: "25px",
              border: "1px solid gray",
            }}
          >
            {dayOfWeek}
          </div>
        ))}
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
          mountDaysArray.map((day) => {
            const todayOnlyDay = String(today).slice(-2);
            const isItToday =
              !!today && !!todayOnlyDay && Number(day) === Number(todayOnlyDay);

            return (
              <div
                key={day}
                style={{
                  // width: "100px",
                  // height: "100px",
                  // border: "1px solid gray",
                  color: isItToday ? "blue" : "none",
                  // font-weight:  isItToday ? "bold" : "none",
                }}
                onClick={() => handleClick(day)}
                className="w-[100px] h-[100px] border border-gray-500 flex items-center justify-center"
              >
                {day}
              </div>
            );
          })
        ) : (
          <div>Нет подходящих результатов</div>
        )}
      </div>

      <p>Первый день недели: {dayOfWeek}</p>
      <p>Выбранный день: {dayClick}</p>
    </div>
  );
};

export default CalendarPage;

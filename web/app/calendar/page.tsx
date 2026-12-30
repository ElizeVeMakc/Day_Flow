"use client";

import { useEffect, useState } from "react";
import { getTodayLocal } from "../types";

const CalendarPage = () => {
  const [lastDay, setLastDay] = useState("");
  const [today, setToday] = useState("");
  const [dayOfWeek, setDayOfWeek] = useState("");
  const [dayClick, setDayClick] = useState("");
  const [mouthState, setMouthState] = useState("");
  const [yearState, setYearState] = useState("");

  useEffect(() => {
    setToday(getTodayLocal());

    const now = new Date();
    const lastDay = new Date(
      now.getFullYear(),
      now.getMonth() + 1,
      0,
    ).getDate();

    setMouthState(String(now.getMonth() + 1).padStart(2, "0"));
    setYearState(String(now.getFullYear()));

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
    setDayClick(String(day).padStart(2, "0"));
  };

  return (
    <div>
      <h1>Календарь</h1>
      <p>Текущая дата: {today}</p>

      <div className="flex flex-wrap w-[700px] italic">
        {daysOfWeek.map((dayOfWeek) => (
          <div
            key={dayOfWeek}
            className="w-[100px] h-[25px] border border-gray-500 flex items-center justify-center"
          >
            {dayOfWeek}
          </div>
        ))}
      </div>

      <div className="flex flex-wrap w-[700px]">
        {emptySlots.map((slot) => (
          <div
            key={`empty-${slot}`}
            className="w-[100px] h-[100px] border border-gray-500 flex items-center justify-center"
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
                onClick={() => handleClick(day)}
                className={`w-[100px] h-[100px] border flex items-center justify-center ${
                  isItToday ? "text-[#96B3D2]" : ""
                }  ${Number(dayClick) == day ? "border-teal-500" : "border-gray-500 "}`}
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
      {!!dayClick && (
        <p>
          Выбранный день: {`${yearState + "-" + mouthState + "-" + dayClick}`}
        </p>
      )}
    </div>
  );
};

export default CalendarPage;

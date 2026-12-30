"use client";

import { useEffect, useState } from "react";
import { getTodayLocal } from "../types";
import { taskList } from "../data";

const CalendarPage = () => {
  const [lastDay, setLastDay] = useState("");
  const [today, setToday] = useState("");
  const [dayOfWeek, setDayOfWeek] = useState("");
  const [dayClick, setDayClick] = useState("");
  const [mouthState, setMouthState] = useState("");
  const [yearState, setYearState] = useState("");

  const [tasks, setTasks] = useState(taskList);

  useEffect(() => {
    // установка дат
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

  useEffect(() => {
    const saved = localStorage.getItem("day-flow-tasks");

    if (!saved) {
    } else {
      try {
        const parsedTasks = JSON.parse(saved);
        setTasks(parsedTasks);
      } catch (error) {
        console.error("Error parsing tasks from localStorage:", error);
      }
    }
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

  const choosenDay = !!dayClick && `${yearState}-${mouthState}-${dayClick}`;

  const choosenDayTasks = tasks.filter((task) => task.date === choosenDay);

  const mounth = [
    "январь",
    "февраль",
    "март",
    "апрель",
    "май",
    "июнь",
    "июль",
    "август",
    "сентябрь",
    "октябрь",
    "ноябрь",
    "декабрь",
  ];

  const hendlerNextYear = () => {
    if (Number(mouthState) === 12) {
      setMouthState("01");
      setYearState(String(Number(yearState) + 1));
    } else {
      setMouthState(String(Number(mouthState) + 1).padStart(2, "0"));
    }
  };


  return (
    <div>
      <h1 className="text-2xl font-bold">Календарь</h1>
      <div className="m-[4px]">
        {!!mouthState && !!yearState && (
          <div className="flex">
            <button>←</button>
            <h2 className="text-xl font-bold">
              {mounth[Number(mouthState) - 1]} {yearState}
            </h2>
            <button onClick={hendlerNextYear}>→</button>
          </div>
        )}
      </div>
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
        {/* клетка даты */}
        {Array.isArray(mountDaysArray) && mountDaysArray.length > 0 ? (
          mountDaysArray.map((day) => {
            const todayOnlyDay = String(today).slice(-2);
            const isItToday =
              !!today && !!todayOnlyDay && Number(day) === Number(todayOnlyDay);

            const cellDate = `${yearState}-${mouthState}-${String(day).padStart(2, "0")}`;

            const haveDayTask = tasks.some((task) => task.date === cellDate);

            return (
              <div
                key={day}
                onClick={() => handleClick(day)}
                className={`w-[100px] h-[100px] border flex items-center justify-center ${
                  isItToday ? "text-[#96B3D2]" : ""
                }  ${Number(dayClick) == day ? "border-teal-500" : "border-gray-500 "}`}
              >
                {day}{" "}
                {haveDayTask ? (
                  <div className="w-2 h-2 rounded-full bg-teal-500" />
                ) : (
                  ""
                )}
              </div>
            );
          })
        ) : (
          <div>Нет подходящих результатов</div>
        )}
      </div>

      <div>Первый день недели: {dayOfWeek}</div>
      {!!dayClick && <div>Выбранный день: {choosenDay}</div>}

      <div>Количество задач: {tasks.length}</div>

      {!!dayClick && (
        <div>
          Задачи на выбранный день:{" "}
          {choosenDayTasks.length > 0
            ? choosenDayTasks.map((task) => <p key={task.id}>{task.title}</p>)
            : "Нет задач на эту дату"}
        </div>
      )}
    </div>
  );
};

export default CalendarPage;

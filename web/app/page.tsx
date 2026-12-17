"use client";

import { useState } from "react";
import DayPicker from "./components/DayPicker";
import TasksList from "./components/TasksList";

const HomePage = () => {
  const [selectedDate, setSelectedDate] = useState<string>("2026-12-17");

  return (
    <div>
      <main>
        <div>
          <h1>Day Flow</h1>

          <DayPicker selectedDate={selectedDate} onChange={setSelectedDate} />
          <TasksList selectedDate={selectedDate} />
        </div>
      </main>
    </div>
  );
};

export default HomePage;

"use client";

import DayPicker from "./components/DayPicker";
import TasksList from "./components/TasksList";

const HomePage = () => {
  return (
    <div>
      <main>
        <div>
          <h1>Day Flow</h1>

          <DayPicker
            selectedDate={"2026-03-17"}
            onChange={() => {
              new Date().toISOString().slice(0, 10);
            }}
          />
          <TasksList />
        </div>
      </main>
    </div>
  );
};

export default HomePage;

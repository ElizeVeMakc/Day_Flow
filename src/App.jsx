import { useState } from "react";

const App = () => {
  const todayUtc = new Date().toISOString().slice(0, 10);
  const [selectedDate, setSelectedDate] = useState(todayUtc);

  return (
    <div>
      <h1 className="title">Привет! Это Day Flow.</h1>
      <input
        type="date"
        value={selectedDate}
        onChange={(e) => setSelectedDate(e.target.value)}
      />
      <p>Выбранная дата: {selectedDate}</p>
    </div>
  );
};

export default App;

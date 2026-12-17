"use client";

const DayPicker = ({
  selectedDate,
  onChange,
}: {
  selectedDate: string;
  onChange: (date: string) => void;
}) => {
  const today = "2026-12-17";

  return (
    <div>
      <input
        type="date"
        value={selectedDate}
        onChange={(e) => onChange(e.target.value)}
      />
      <button onClick={() => onChange(today)}>Today</button>

      <div>Выбранная дата: {selectedDate}</div>
    </div>
  );
};

export default DayPicker;

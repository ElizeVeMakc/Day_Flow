"use client";

const DayPicker = ({
  selectedDate,
  onChange,
}: {
  selectedDate: string;
  onChange: (date: Date) => void;
}) => {
  const today = "2026-03-17";

  return (
    <div>
      <input
        type="date"
        value={selectedDate}
        onChange={(e) => onChange(new Date(e.target.value))}
      />
      <button onClick={() => onChange(new Date(today))}>Today</button>

      <div>Выбранная дата: {selectedDate}</div>
    </div>
  );
};

export default DayPicker;

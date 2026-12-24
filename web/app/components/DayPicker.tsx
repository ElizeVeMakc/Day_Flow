"use client";

const DayPicker = ({
  selectedDate,
  onChange,
  getTodayLocal,
}: {
  selectedDate: string;
  onChange: (date: string) => void;
  getTodayLocal: () => string;
}) => {
  return (
    <div>
      <input
        type="date"
        value={selectedDate}
        onChange={(e) => onChange(e.target.value)}
      />
      <button onClick={() => onChange(getTodayLocal())}>Сегодня</button>

      <div>Выбранная дата: {selectedDate}</div>
    </div>
  );
};

export default DayPicker;

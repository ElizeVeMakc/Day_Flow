const AddTask = ({ setSelectedDate, taskList }) => {
  const HandlleAddTask = () => {
    console.log({ setSelectedDate, taskList });
  };
  return (
    <div>
      <input type="text" />
      <button onClick={HandlleAddTask}>Добавить задачу +</button>
    </div>
  );
};
export default AddTask;

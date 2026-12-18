const AddTask = ({
  tasks,
  setTasks,
}: {
  tasks: {
    id: number;
    title: string;
    date: string;
    isCompleted: boolean;
  }[];
  setTasks: (date: string) => void;
}) => {
  const HandlleAddTask = () => {
    console.log({ tasks, setTasks });
  };
  
  return (
    <div>
      <input type="text" />
      <button onClick={HandlleAddTask}>Добавить задачу +</button>
    </div>
  );
};
export default AddTask;

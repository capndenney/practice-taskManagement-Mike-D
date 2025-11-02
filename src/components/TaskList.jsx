import sampleTasks from "../mockData/sampleTasks";
import { Link } from "react-router";

const TaskList = () => {
  const tasksJSX = sampleTasks.map((task) => {
    return (
      <Link to={"/details/" + task.id} key={task.id}>
        {task.title}
        <li key={task.id}>{task.Title}</li>
      </Link>
    );
  });

  return (
    <>
      <h2>Tasks</h2>
      <ul>{tasksJSX}</ul>
    </>
  );
};

export default TaskList;

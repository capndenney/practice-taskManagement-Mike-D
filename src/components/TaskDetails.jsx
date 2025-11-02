import sampleTasks from "../mockData/sampleTasks";
import { useParams, Link } from "react-router";

const TaskDetails = () => {
  const { id } = useParams();
  const idx = id - 1
    const taskLoad = sampleTasks[idx]

  if (!sampleTasks[idx]) {
    return (
      <>
        <p>Error: Invalid Task ID</p>
        <Link to="/">
          <button type="button" id="back">
            Back
          </button>
        </Link>
      </>
    );
  } else {
    return (
      <div>
        <h2>{taskLoad.title}</h2>
        <p>{taskLoad.description}</p>
        <Link to="/">
          <button type="button" id="back">
            Back
          </button>
        </Link>
      </div>
    );
  }
};

export default TaskDetails;

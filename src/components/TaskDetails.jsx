import sampleTasks from "../mockData/sampleTasks";
import { useParams, Link } from "react-router";

const TaskDetails = () => {
  const { id } = useParams();

  if (!sampleTasks[id]) {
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
      <p>Sample page</p>
      //TODO: Display details for task selected
      //TODO: Back/Home Button
    );
  }
};

export default TaskDetails;

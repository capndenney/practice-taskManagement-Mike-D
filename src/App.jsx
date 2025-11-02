import { BrowserRouter as Router, Routes, Route } from "react-router";
import "./App.css";
import TaskList from "./components/TaskList";
import TaskDetails from "./components/TaskDetails";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<TaskList />} />
        <Route path="/details/:id" element={<TaskDetails />} />
      </Routes>
    </Router>
  );
}

export default App;

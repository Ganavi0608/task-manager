import React, { useState } from "react";
import AddTask from "./AddTask";
import TaskList from "./TaskList";
import TaskSummary from "./TaskSummary";

function App() {
  const [page, setPage] = useState("add");

  return (
    <div className="container">
      <h1>Task Manager</h1>

      <div className="nav-buttons">
        <button onClick={() => setPage("add")}>Add Task</button>
        <button onClick={() => setPage("list")}>Task List</button>
        <button onClick={() => setPage("summary")}>Summary</button>
      </div>

      {page === "add" && <AddTask />}
      {page === "list" && <TaskList />}
      {page === "summary" && <TaskSummary />}
    </div>
  );
}

export default App;

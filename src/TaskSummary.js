import React from "react";
import useTaskStore from "./store";

function TaskSummary() {
  const tasks = useTaskStore((state) => state.tasks);

  const completed = tasks.filter((t) => t.completed).length;
  const pending = tasks.filter((t) => !t.completed).length;

  return (
    <div className="summary-box">
      <h2>Task Summary</h2>
      <p><strong>Completed:</strong> {completed}</p>
      <p><strong>Pending:</strong> {pending}</p>
    </div>
  );
}

export default TaskSummary;

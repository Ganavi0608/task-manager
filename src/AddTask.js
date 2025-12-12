import React, { useState } from "react";
import useTaskStore from "./store";

function AddTask() {
  const [title, setTitle] = useState("");
  const addTask = useTaskStore((state) => state.addTask);

  const handleAdd = () => {
    if (title.trim() === "") return;
    addTask(title);
    setTitle("");
  };

  return (
    <div>
      <h2>Add Task</h2>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}

export default AddTask;

import { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://127.0.0.1:8000/tasks";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getTasks();
  }, []);

  const getTasks = async () => {
    const response = await axios.get(API_URL);
    setTasks(response.data);
  };

  const filterTasks = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/tasks/filter?title=" + search,
      );
      setTasks(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addTask = async () => {
    if (task.trim() === "") {
      alert("Please enter a task");
      return;
    }

    await axios.post(API_URL, { title: task });
    setTask("");
    getTasks();
  };

  const editTask = async (id, oldTitle) => {
    const newTask = prompt("Enter updated task:", oldTitle);
    if (newTask === null || newTask.trim() === "") return;

    await axios.put(`${API_URL}/${id}`, {
      title: newTask,
    });

    getTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    getTasks();
  };

  return (
    <div>
      <h1>To-Do List</h1>

      <input
        type="text"
        placeholder="Enter your task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>Add Task</button>
      <div>
        <input
          type="text"
          placeholder="Search task"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button onClick={filterTasks}>Search</button>
        <button onClick={getTasks}>Show All</button>
      </div>

      <ul>
        {tasks.map((item) => (
          <li key={item.id}>
            {item.title}

            <button onClick={() => editTask(item.id, item.title)}>Edit</button>

            <button onClick={() => deleteTask(item.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

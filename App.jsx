import {useState} from "react";
function App(){
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  
  const addTask = ()=>{
  
    if(task.trim()===""){
      alert("Please enter a task");
      return;
    }

    setTasks([...tasks, task]);
    setTask("");
  };

  const deleteTask = (index)=>{
    const updatedTasks = tasks.filter(
      (item, i)=> i !== index
    );

    setTasks(updatedTasks);
  };

  const editTask = (index)=>{
    const newTask = prompt(
      "Enter updated task:",
      tasks[index]
    );

    if(newTask === null)return;
    
    if(newTask.trim() === ""){
      alert("Task cannot be empty");
      return;
    }

    const updatedTasks = [...tasks];

    updatedTasks[index] = newTask;

    setTasks(updatedTasks);
  };

  return (
    <div>
      <h1>To-Do-List</h1>

      <input 
       type="text"
       placeholder="Enter your task"
       value={task}
       onChange={(e)=>setTask(e.target.value)} 
      />

      <button onClick={addTask}>Add Task</button>

      <ul>
        {tasks.map((item, index)=>(

          <li key={index}>

            {item}

            <button onClick={()=>editTask(index)}>Edit</button>

            <button onClick={()=>deleteTask(index)}>Delete</button>

          </li>
        ))}
      </ul>

    </div>
  );
}

export default App
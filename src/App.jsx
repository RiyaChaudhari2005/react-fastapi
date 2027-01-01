import {useState} from "react";
function App(){
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [completedTasks, setCompletedTasks] = useState([]);

  const addTask = ()=>{
  
    if(task.trim()===""){
      alert("Please enter a task");
      return;
    }

    setTasks([...tasks, task]);
    setCompletedTasks([...completedTasks, false]);
    setTask("");
  };

  const deleteTask = (index)=>{
    const updatedTasks = tasks.filter(
      (item, i)=> i !== index);
    const updatedCompleted = completedTasks.filter((item, i)=> i !== index);

    setTasks(updatedTasks);

  setCompletedTasks(updatedCompleted);  
  };

  const toggleTask = (index)=>{
    const updatedCompleted = [...completedTasks];

    updatedCompleted[index]=! updatedCompleted[index];

    setCompletedTasks(updatedCompleted);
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
            <input 
             type="checkbox"
             checked={completedTasks[index] || false}
             onChange={() => toggleTask(index)}  
            />

            <span 
             style={{
              textDecoration:completedTasks[index]? "line-through":"none"
             }}
            >
              {item}
            </span>

            <button onClick={()=>editTask(index)}>Edit</button>
            <button onClick={()=>deleteTask(index)}>Delete</button>
          </li>
        ))}
      </ul>

    </div>
  );
}

export default App
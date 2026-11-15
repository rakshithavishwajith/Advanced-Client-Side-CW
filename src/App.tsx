import { useEffect, useState } from "react";
import { getTasks } from "./services/taskService";
import type { Task } from "./types/task";
import TaskCard from "./components/TaskCard";

function App () {
  const [tasks, setTasks] = useState < Task [] > ([]);
  
  useEffect (() => {
    getTasks() 
      .then((data) => {
        setTasks (data) ;
      })
      .catch((error) => {
        console.error ("Error while loading tasks" , error) ;
    
      }) ;

  } , [] );

  return (
    <div>
      <h1>TaskFlow - Personal Task Manager</h1>
      <p>Total Tasks {tasks.length} </p>

      <h2> My Tasks</h2>

      {tasks.map((task) => (
        <TaskCard key={task.id} task= {task} />
      ) 
      )}  
    </div>  
    
  );
}

export default App;



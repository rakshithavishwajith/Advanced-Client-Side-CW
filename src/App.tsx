import { useEffect, useState } from "react";
import { getTasks } from "./services/taskService";
import type { Task } from "./types/task";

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
        <div key = {task.id} >
          <h3> {task.title}</h3>
          <p> {task.description}</p>
          <p> Priority {task.priority}</p>
          <p> Status {task.status}</p>
          <p> Due date {task.dueDate}</p>
          <hr/>
        </div>
      ) 
      )}  
    </div>  
    
  );
}

export default App;



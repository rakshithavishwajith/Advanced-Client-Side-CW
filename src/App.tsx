import { useEffect, useState } from "react";
import { getTasks } from "./services/taskService";
import type { Task } from "./types/task";
import TaskCard from "./components/TaskCard";
import "./App.css";
import TaskForm from "./components/TaskForm";

const storageKey = "taskflowTasks" ; 


function App () {

  const [isLoaded, setIsLoaded] = useState(false);
  const [loadError, setLoadError] =useState("");
  const [tasks, setTasks] = useState < Task [] > ([]);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  
  useEffect (() => {
    let cancelled = false;
    async function loadTasks() {
      try {
        const savedTasks = localStorage.getItem (storageKey) ;

      
        if (savedTasks !== null ) {
          try {
            const parsedTasks : Task [] = JSON.parse(savedTasks);

            if (Array.isArray(parsedTasks)) {
              if ( !cancelled) {
                setTasks(parsedTasks);
                setIsLoaded(true) ;
              }
              return
            }

          } catch (error) {
            console.error ("Invalid saved tasks" , error);
          }
        }
        const data = await getTasks();

        if (! cancelled) {
          setTasks(data);
          setIsLoaded(true);
        }
      
      } catch (error) {
        if (! cancelled) {
          setLoadError("Unable to load tasks");
        }
        console.error(error);
      }
    }

    void loadTasks ();

    return () => {
      cancelled = true;
    };
  }, []);

  
  useEffect (() => {
    if (!isLoaded) {
      return;
    }

    try {
      localStorage.setItem(storageKey, JSON.stringify(tasks));
    } catch (error) {
      console.error ("unable to save tasks" , error) ;
    }
  }, [tasks, isLoaded] );
    

  const totalTasks = tasks.length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In progress"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  function handleAddTask (task : Task) {
    setTasks((previousTasks) => [...previousTasks, task]);
  
  }

  function handleEditTask (task : Task) {
    console.log("Selected task:", task);
    setEditingTask(task);
  }

  function handleUpdateTask (updatedTask : Task){
    setTasks ((previousTasks) => previousTasks.map((task) =>
    task.id === updatedTask.id ? updatedTask :task));
    setEditingTask(null);
  }

  function handleDeleteTask (id : number){
    const confirmed = window.confirm(
      "Are you sure you want delete this task?"
    );

    if (!confirmed){
      return;
    }
    setTasks((previousTasks) => previousTasks.filter((task) => task.id !== id));

    if (editingTask?.id === id){
      setEditingTask(null);
    }
  }

  if (loadError) {
    return <p role = "alert">{loadError}</p>;
  }

  if(!isLoaded) {
    return <p role = "status">Loading tasks...</p>
  }

  return (
    <div>
      <h1>TaskFlow - Personal Task Manager</h1>
      <p>Total Tasks {tasks.length} </p>

      <div className="dashboard">
        <div className="stats">
          <h3>Total Tasks</h3>
          <p> {totalTasks} </p>
        </div>

        <div className="stats">
          <h3> Pending </h3>
          <p> {pendingTasks} </p>
        </div>

        <div className="stats">
          <h3> In progress </h3>
          <p> {inProgressTasks} </p>
        </div>

        <div className="stats">
          <h3> Completed </h3>
          <p> {completedTasks} </p>
        </div>
      </div>

      {editingTask !== null ? ( 
        <TaskForm
        key={`edit-${editingTask.id}`}
        initialTask={editingTask}
        onAddTask={handleUpdateTask}
        onCancel={() => setEditingTask(null)}
        />

      ) : (
        <TaskForm key="add-task"
        onAddTask={handleAddTask}
        />
      )}

      <h2> My Tasks</h2>
      <br></br>

      <div className="task-grid">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} onEdit={handleEditTask} onDelete={handleDeleteTask}/>
      ) 
      )}
      </div> 
    </div>  
    
  );


  
}

export default App;









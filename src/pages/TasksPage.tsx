import { useEffect, useState } from "react";
import { getTasks } from "../services/taskService";
import type { Task, TaskPriority, TaskStatus } from "../types/task";
import TaskCard from "../components/TaskCard";
import "../App.css";
import TaskForm from "../components/TaskForm";

const storageKey = "taskflowTasks" ; 


function TasksPage () {

  const [isLoaded, setIsLoaded] = useState(false);
  const [loadError, setLoadError] =useState("");
  const [tasks, setTasks] = useState < Task [] > ([]);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState <TaskStatus | "All"> ("All");
  const [priorityFilter, setPriorityFilter] = useState <TaskPriority | "All"> ("All");
  const [sortOrder , setSortOrder] = useState <"asc" | "desc"> ("asc");
  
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

  const filteredTasks = tasks.filter((task) => {
    const query = searchTerm.trim().toLowerCase();

    const matchesSearch = task.title.toLowerCase().includes(query) ||
    task.description.toLowerCase().includes(query);

    const matchesStatus = statusFilter === "All" || task.status === statusFilter;
    const matchesPriority = priorityFilter === "All" || task.priority === priorityFilter;

    return (
      matchesSearch && matchesStatus && matchesPriority
    );
  });

  const visibleTasks = [...filteredTasks].sort((a,b) => {
    return sortOrder === "asc" ? a.dueDate.localeCompare(b.dueDate) : 
    b.dueDate.localeCompare(a.dueDate);
  });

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

      <section className="task-filters">
        <div>
          <label htmlFor="search">Search Tasks</label>
          <input id="search" type="search" value={searchTerm} 
          onChange={(event) =>
            setSearchTerm(event.target.value)
          }
          placeholder="Search tasks..."
          />
        </div>

        <div>
          <label htmlFor="statusFilter">Status</label>
          <select id="statusFilter" value={statusFilter} onChange={(event) =>
            setStatusFilter(
              event.target.value as TaskStatus | "All"
            )
          }
          >
            <option value= "All">All Statuses</option>
            <option value= "Pending">Pending</option>
            <option value= "In progress">In progress</option>
            <option value= "Completed">Completed</option>

          </select>
        </div>

        <div>
          <label htmlFor="priorityFilter">Priority</label>
          <select id="priorityFilter" value={priorityFilter} onChange={(event) =>
            setPriorityFilter(
              event.target.value as TaskPriority | "All"
            )
          }
          >
            <option value= "All">All Priorities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        <div>
          <label htmlFor="sortOrder"> Sort by due date</label>
          <select id = "sortOrder" value={sortOrder} onChange={(event) =>
            setSortOrder(event.target.value as "asc" | "desc"
            )
          }
          >

            <option value= "asc"> Eaeliest First</option>
            <option value= "desc">Latest First</option>
          </select>
        </div>
      </section>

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
      {visibleTasks.map((task) => (
        <TaskCard key={task.id} task={task} onEdit={handleEditTask} onDelete={handleDeleteTask}/>
      ) 
      )}
      {visibleTasks.length === 0 && (
        <p role="status">No matching tasks found</p>
      )}
      </div> 
    </div>  
    
  ); 
}
export default TasksPage;









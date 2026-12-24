import { useEffect, useState } from "react";
import { getTasks } from "../services/taskService";
import type { Task, TaskPriority, TaskStatus } from "../types/task";
import TaskCard from "../components/TaskCard";
import "../App.css";
import TaskForm from "../components/TaskForm";
import { useTaskStore } from "../store/taskStore";
import TaskStats from "../components/TaskStats";

const storageKey = "taskflowTasks" ; 


function TasksPage () {

  const tasks = useTaskStore((state) => state.tasks);
  const isLoaded = useTaskStore((state) => state.isLoaded);
  const loadError = useTaskStore((state) => state.error);
  const storageError = useTaskStore((state) => state.storageError);
  const loadTasks = useTaskStore((state) => state.loadTasks);
  const addTask = useTaskStore ((state) => state.addTask);
  const updateTask = useTaskStore((state)=> state.updateTask);
  const deleteTask = useTaskStore((state)=> state.deleteTask);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState <TaskStatus | "All"> ("All");
  const [priorityFilter, setPriorityFilter] = useState <TaskPriority | "All"> ("All");
  const [sortOrder , setSortOrder] = useState <"asc" | "desc"> ("asc");
  
  useEffect(() => {
    void loadTasks();
  }, [loadTasks]);

  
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
    addTask(task);
  
  }

  function handleEditTask (task : Task) {
    console.log("Selected task:", task);
    setEditingTask(task);
  }

  function handleUpdateTask (task : Task){
    updateTask(task);
    setEditingTask(null);
  }

  function handleDeleteTask (id : number){
    const confirmed = window.confirm(
      "Are you sure you want delete this task?"
    );

    if (!confirmed){
      return;
    }
    deleteTask(id);

    if (editingTask?.id === id){
      setEditingTask(null);
    }
  }

  if (loadError) {
    return <p role = "alert">{loadError}</p>;
  }

  {storageError && ( <p role="alert" >{storageError}</p>)}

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

      <TaskStats tasks={tasks} />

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









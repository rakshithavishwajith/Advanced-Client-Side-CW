import { useState } from "react";
import type { FormEvent } from "react"; 
import type { Task ,TaskPriority, TaskStatus } from "../types/task";
import Button from "./Button";
import "./TaskForm.css";

interface TaskFormProperties {
    onAddTask : (task : Task) => void;
    initialTask?: Task;
    onCancel?: () => void;
}    

function TaskForm ({onAddTask, initialTask, onCancel} : TaskFormProperties) {

    const [title , setTitle] = useState( initialTask?.title ??"") ;
    const [description, setDescription] = useState(initialTask?.description ??"");
    const [priority, setPriority] = useState <TaskPriority>(initialTask?.priority ??"Medium");
    const [status , setStatus] = useState <TaskStatus> (initialTask?.status ??"Pending");
    const [dueDate , setDueDate]  = useState (initialTask?.dueDate ??"");
    const [error, setError] = useState ("");
    

    function handleSubmit (event : FormEvent<HTMLFormElement>) {
        event.preventDefault() ;

        if (title.trim() === "") {
            setError ("Task title is required");
            return ;
        }

        if (description.trim () === "") {
            setError ("Task description is required") ;
            return ;
        }

        if (dueDate === "") {
            setError ("Please select due date") ;
            return;
        }

        setError ("") ;
        console.log ("Form Submitted");

        const newTask : Task = {
            id : initialTask?.id ?? Date.now (),
            title : title.trim() ,
            description : description.trim() ,
            priority : priority ,
            status : status,
            dueDate: dueDate ,
            createdDate :
            initialTask?.createdDate ??
            new Date ().toISOString().split("T")[0],
        } ;

        console.log ("New task created" , newTask);
        onAddTask (newTask);

        setTitle("") ;
        setDescription("");
        setPriority("Medium");
        setStatus("Pending") ;
        setDueDate("");
        setError("") ;

    }

    return (
        <form  className = "task-form "onSubmit={handleSubmit}>
            <h2>{initialTask ? "Edit Task" : "Add New Task"}</h2>
            <div>
                <label htmlFor="taskTitle"> Task Title </label>

                <input id = "taskTitle"
                type="text" value={title}
                onChange={(event ) => setTitle(event.target.value)}
                placeholder="Enter task title"
                aria-invalid = {error === "Task title is required"}
                />
            </div>

            <div>
                <label htmlFor="taskDescription">Description</label>

                <textarea id="taskDescription" value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Enter task description"
                rows = {4}
                />
            </div>

            <div>
                <label htmlFor="taskPriority"> Priority</label>
                
                <select id = "taskPriority" value={priority}
                onChange={(event) => setPriority(event.target.value as TaskPriority)}
                >
                    <option value= "Low" > Low </option>
                    <option value= "Medium"> Medium</option>
                    <option value = "High" > High </option>

                </select>
            </div>

            <div>
                <label htmlFor="taskStatus"> Status</label>

                <select id = "taskStatus" value={status}
                onChange={(event) => setStatus(event.target.value as TaskStatus)}
                >
                    <option value= "Pending"> Pending</option>
                    <option value = "In progress" > In progress</option>
                    <option value = "Completed" > Completed </option>

                </select>
            </div>

            <div> 
                <label htmlFor="DueDate"> Due Date</label>

                <input id = "DueDate" type="date" value={dueDate}
                onChange={(event) => setDueDate(event.target.value)}

                />
            </div>

            {error  && (
                <p id = "form-error" role = "alert" className="form-error"> 
                {error}
                </p>)}

            <Button type = "submit" >
                {initialTask ? "Update Task" : "Add Task"}
            </Button>

            {onCancel && (
                <button type="button" onClick={onCancel}>Cancel</button>
            )}

        </form>
    ) ;
}

export default TaskForm ;
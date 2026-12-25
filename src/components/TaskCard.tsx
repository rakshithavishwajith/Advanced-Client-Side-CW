import type {Task} from "../types/task";
import {Link} from "react-router-dom";
import "./TaskCard.css";

interface TaskCardProperties {
    task : Task;
    onEdit : (task : Task) => void;
    onDelete : (id : number) => void;
}

function TaskCard({task,onEdit,onDelete} : TaskCardProperties) {
    return (
        <div className="task-card">
            <h3> {task.title}</h3>
            <p> {task.description}</p>
            <div className="taskBadges">
                <span className= {`priorityBadge priority-${task.priority.toLowerCase()}`}>
                    {task.priority}
                </span>

                <span className= {`statusBadge status-${task.status.toLowerCase().replaceAll(" ", "-")}`}>
                    {task.status}
                </span>
            </div>
            
            <p>Due date: {task.dueDate}</p>
            <hr />

            <Link to = {`/tasks/${task.id}`}> View details </Link>

            <hr />

            <div style={{ display: "flex", gap: "10px" }}>
                <button 
                    type="button" 
                    onClick={() => {
                        console.log("clicked");
                        onEdit(task);
                    }}
                >
                    Edit
                </button>

                <button type="button" onClick={() => onDelete(task.id)}>Delete</button>
            </div>    
        </div>
    
    );  
}



export default TaskCard;
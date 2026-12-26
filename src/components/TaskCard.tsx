import type {Task} from "../types/task";
import {Link} from "react-router-dom";
import Button from "./Button";
import "./TaskCard.css";
import StatusBadge from "./StatusBadge";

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

                <StatusBadge status = {task.status} />
            </div>
            
            <p>Due date: {task.dueDate}</p>
            <hr />

            <Link to = {`/tasks/${task.id}`}> View details </Link>

            <hr />

            <div style={{ display: "flex", gap: "10px" }}>
                <Button
                    variant = "secondary" 
                    onClick={() => {
                        console.log("clicked");
                        onEdit(task);
                    }}
                >
                    Edit
                </Button>

                <Button variant ="danger" onClick={() => onDelete(task.id)}>Delete</Button>
            </div>    
        </div>
    
    );  
}



export default TaskCard;
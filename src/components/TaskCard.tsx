import type {Task} from "../types/task";
import "./TaskCard.css";

interface TaskCardProperties {
    task : Task;
}

function TaskCard({task} : TaskCardProperties) {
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
        </div>
    );
}

export default TaskCard;
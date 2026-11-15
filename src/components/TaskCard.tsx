import type {Task} from "../types/task";

interface TaskCardProperties {
    task : Task;
}

function TaskCard({task} : TaskCardProperties) {
    return (
        <div>
            <h3> {task.title}</h3>
            <p> {task.description}</p>
            <p> priority {task.priority}</p>
            <p> status {task.status}</p>
            <p>Due date {task.dueDate}</p>
            <hr />
        </div>
    );
}

export default TaskCard;
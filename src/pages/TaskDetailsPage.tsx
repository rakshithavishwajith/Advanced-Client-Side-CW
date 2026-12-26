import { useEffect } from "react";
import {Link, useParams} from "react-router-dom";
import { useTaskStore } from "../store/taskStore";
import StatusBadge from "../components/StatusBadge";

function TaskDetailsPage (){
    const {id} = useParams();

    const tasks = useTaskStore((state) => state.tasks);
    const loadTasks = useTaskStore((state)=> state.loadTasks);
    const isLoaded = useTaskStore((state)=> state.isLoaded);
    const error = useTaskStore((state)=> state.error);

    useEffect(()=> {
        void loadTasks();
    }, [loadTasks]
    );

    if (error) {
        return <p role="alert">{error}</p>;
    }

    if (!isLoaded) {
        return <p role="status">Loading task...</p>;
    }

    const task = tasks.find(
        (item) => item.id === Number(id)
    );

    if (!task) {
        return(
            <section>
                <h1> Task not found</h1>
                <Link to= "/tasks"> Back to tasks</Link>
            </section>
        );
    }

    return (
        <article>
            <h1> {task.title}</h1>
            <p> {task.description}</p>
            <p> Priority : {task.priority}</p>
            <StatusBadge status = {task.status} />
            <p> Due date : {task.dueDate}</p>

            <Link to= "/tasks"> Back to tasks</Link>
        </article>
    );

}
export default TaskDetailsPage;
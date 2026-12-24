import { useEffect } from "react";
import {Link} from "react-router-dom";
import { useTaskStore } from "../store/taskStore";
import TaskStats from "../components/TaskStats";

function DashboardPage (){
    const tasks = useTaskStore((state) => state.tasks);
    const loadTasks = useTaskStore((state)=> state.loadTasks);
    const isLoaded = useTaskStore((state)=> state.isLoaded);
    const error = useTaskStore ((state)=> state.error);


    useEffect (() => {
        void loadTasks();
    }, [loadTasks]);

    if (error){
        return <p role="alert" >{error}</p>
    }
    
    if (!isLoaded) {
        return <p role="status">Loading dashboard...</p>
    }

    return(
        <section>
            <h1> TaskFlow Dashboard</h1>

            <TaskStats tasks={tasks} />

            <Link to= "/tasks">Manage Tasks</Link>
        </section>
    );
}
export default DashboardPage;
import type {Task} from "../types/task";
import StatCard from "./StatCard";

interface TaskStatsProperties {
    tasks : Task[]; 
}

function TaskStats ({tasks} : TaskStatsProperties){
    return (
        <section className="stats-grid" aria-label="Task statistics">
            <StatCard label = "Total Tasks" value = {tasks.length}/>

            <StatCard label="Pending" value={tasks.filter (
                (task) => task.status === "Pending"
            ).length} />

            <StatCard label="In progress" value={tasks.filter (
                (task) => task.status === "In progress"
            ).length} />

            <StatCard label="Completed" value={tasks.filter (
                (task) => task.status === "Completed"
            ).length} />

        </section>
    );
}
export default TaskStats;
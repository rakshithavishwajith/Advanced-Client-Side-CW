import {Link} from "react-router-dom";

function DashboardPage() {
    return (
        <section>
            <h1> Taskflow Dashboard</h1>
            <p>Organize your tasks and track your progress</p>

            <Link to= "/tasks">Manage Tasks</Link>
        </section>
    );
}
export default DashboardPage;
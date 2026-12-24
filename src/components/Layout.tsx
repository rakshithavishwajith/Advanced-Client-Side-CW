import { NavLink , Outlet} from "react-router-dom";

function Layout (){
    return(
        <>
            <header>
                <nav aria-label = "Main navigation">
                    <NavLink to= "/" end>Dashborad</NavLink>
                    <NavLink to = "/tasks">Tasks</NavLink>
                    <NavLink to = "/about">About</NavLink>
                </nav>
            </header>

            <main className="page-content"> <Outlet /></main>

            <footer>
                <p> Taskflow - Personal Task Manager</p>
            </footer>
        
        </>
    );

}
export default Layout;
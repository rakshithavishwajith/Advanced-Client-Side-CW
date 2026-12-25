import { NavLink , Outlet, useNavigate} from "react-router-dom";
import { useAuthStore } from "../store/authStore";

function Layout (){

    const logout = useAuthStore((state) => state.logout);
    const navigate = useNavigate();

    function handleLogout (){
        logout();
        navigate("/login", {replace: true});
    }
    return(
        <>
            <header>
                <nav aria-label = "Main navigation">
                    <NavLink to= "/" end>Dashborad</NavLink>
                    <NavLink to = "/tasks">Tasks</NavLink>
                    <NavLink to = "/about">About</NavLink>

                    <button type="button" onClick={handleLogout}>Logout</button>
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
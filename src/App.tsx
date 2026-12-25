import {HashRouter,Routes,Route} from "react-router-dom";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardPage from "./pages/DashboardPage";
import TasksPage from "./pages/TasksPage";
import AboutPage from "./pages/AboutPage";
import NotFoundPage from "./pages/NotFoundPage";
import TaskDetailsPage from "./pages/TaskDetailsPage";
import LoginPage from "./pages/LoginPage";
import "./App.css";

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="login" element= {<LoginPage/>} />
        <Route element = {<ProtectedRoute />}>

          <Route element= {<Layout />}>

            <Route index element = {<DashboardPage />} />
            <Route path="tasks" element = {<TasksPage />} />
            <Route path="tasks/:id" element = {<TaskDetailsPage />} />
            <Route path="about" element= {<AboutPage />}/>
            <Route path="*" element ={<NotFoundPage />} />
          
          </Route>

        </Route>
        
      </Routes>
    </HashRouter>
  );
}
export default App;
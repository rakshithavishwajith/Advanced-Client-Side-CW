import {HashRouter,Routes,Route} from "react-router-dom";
import Layout from "./components/Layout";
import DashboardPage from "./pages/DashboardPage";
import TasksPage from "./pages/TasksPage";
import AboutPage from "./pages/AboutPage";
import NotFoundPage from "./pages/NotFoundPage";
import TaskDetailsPage from "./pages/TaskDetailsPage";
import "./App.css";

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />} >

          <Route index element={<DashboardPage />} />
          <Route path="tasks" element={<TasksPage/>} />
          <Route path="about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
          <Route path="tasks/:id" element = {<TaskDetailsPage/>}/>

        </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;
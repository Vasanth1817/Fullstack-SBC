import {Routes,Route} from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import ContentLayout from "../Components/layouts/ContentLayout";
import Content from "../pages/content"
import Settings from "../pages/Settings";
function AppRoutes(){
    return(
        <Routes>
            <Route element={<ContentLayout/>}>
              <Route index element={<Dashboard/>}/>
              <Route path="/dashboard" element={<Dashboard/>}/>
              <Route path="/Category" element={<Content/>}/>
              <Route path="/Settings" element={<Settings/>}/>
            </Route>
        </Routes>
    );
}
export default AppRoutes;
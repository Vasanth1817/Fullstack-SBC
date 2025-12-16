import { Routes,Route,Navigate } from "react-router-dom";
import AuthRoutes from "./AuthRoutes";
import AppRoutes from "./AppRoutes";
function MainRoute(){
    return(
        <Routes>
            <Route path="*" element={<Navigate to="/auth" />} />
            <Route path="auth/*" element={<AuthRoutes/>}/>
            <Route path="dash/*" element={<AppRoutes/>}/>
        </Routes>
    );
}
export default MainRoute;
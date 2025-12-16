import { Route, Routes } from 'react-router-dom';
import Login from '../pages/login';
import Register from '../pages/Registration';
import OTP from '../pages/Otp';
import LoginLayout from '../Components/layouts/LoginLayout';
function AuthRoutes() {
    return (
        <Routes>
            <Route element={<LoginLayout />} >
            <Route index element={<Login />} />
             <Route path='Registration' element={<Register />} />
                <Route path='Otp' element={<OTP />} />
            </Route>
        </Routes>
    );
}

export default AuthRoutes;
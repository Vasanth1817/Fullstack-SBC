import { useState } from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import api from "../services/Api";
import ProductLogo from "../assets/Smart Buy Center.png";
import { Snackbar  } from "@mui/material";
import {Link} from "react-router-dom";
import { useNavigate } from 'react-router-dom';
function Register(){
    const [name,setName]=useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [error,setError]=useState("");
    const navigate=useNavigate();
    const handleSubmit=async()=>{
        if(!name||!email||!password){
            setError("Please fill all the fields");
            return;
        }
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,16}$/;
            if(email) {
    if(!emailRegex.test(email)) {
        setError("Invalid email format");
        return;
    }
}

if(password) {
    if(!passwordRegex.test(password)) {
         setError("Password must be 8-16 characters and include at least one uppercase letter, one lowercase letter, one number, and one special character.");
        return;
    }
}
        try{
            const res=await api.post("/register",{name,email,password});
            setError(res.data.message || "An error occurred");
            setTimeout(()=>{
                navigate('/');
            },2000)
        }catch(err){
            console.log(err);
            setError(err.response?.data?.message || "An error occurred");
        }
    };
    return(
        <div className="flex flex-col justify-center bg-[#F8FAFC] items-center h-screen">
            <div className="flex flex-col items-center mb-6">
                <img src={ProductLogo} alt="Smart Buy Center" className="w-24 h-24 rounded-full"/>
                <h3 className="text-xl font-semibold mt-2 text-[#1E3A8A]">Smart Buy Center</h3>
            </div>
            <div className=" w-[425px] bg-white shadow-softcard p-10 rounded-lg">
                <h2 className="font-bold text-3xl mb-4  text-center">Hello Again!</h2>
                <p className=" text-lg mb-5  text-center">Ready to Dive In</p>
                {error && <Snackbar open={Boolean(error)} anchorOrigin={{vertical:'top',horizontal:'center'}} onClose={()=>setError('')} autoHideDuration={6000} message={error}/>}
                <div className='w-full'>
                <TextField fullWidth label="Username" variant="outlined" onChange={(e)=>setName(e.target.value)} sx={{marginTop:'10px',marginBottom:'10px',"& .MuiOutlinedInput-root":{borderRadius:'7px'}}} /><br/>
                </div>
                <div className='w-full'>
                <TextField fullWidth label="Email address" variant="outlined" onChange={(e)=>setEmail(e.target.value)} sx={{marginTop:'10px',marginBottom:'10px',"& .MuiOutlinedInput-root":{borderRadius:'7px'}}} /><br/>
                </div>
                <div className='w-full'>
                <TextField fullWidth label="Password (min.8 character)" onChange={(e)=>setPassword(e.target.value)} variant="outlined" sx={{marginTop:'10px',marginBottom:'15px',"& .MuiOutlinedInput-root":{borderRadius:'7px'}}}/><br/>
                </div>
                <Button fullWidth variant="contained"  onClick={handleSubmit} sx={{marginBottom:"10px",bgcolor:'#1E3A8A',fontWeight:'bold',borderRadius:"7px",textTransform: "none",padding:'10px'}}>Sign Up</Button>
                <p className='text-center'>Already registered?<Link to="/">Sign In</Link></p>
            </div>
        </div>
 
    );
};
export default Register;
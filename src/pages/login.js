import { useState } from "react";
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import api from "../services/Api";
import ProductLogo from "../assets/Smart Buy Center.png";
import { Snackbar  } from "@mui/material";
import {Link, useNavigate} from "react-router-dom";
function Login(){
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [error,setError]=useState("");
    const navigate=useNavigate();
    const handleSubmit=async()=>{
            if(!email||!password){
                setError("Please fill all the fields");
                return;
            }
            try{
                const res=await api.post("/login",{email,password});
                localStorage.setItem("token",res.data.token);
                setError(res.data.message);
                setTimeout(()=>{
                    navigate("Otp");
                },1500)
            }catch(err){
                console.log(err);
                setError(err.response?.data?.message);
            }
        };
    return(
        <div className="flex flex-col justify-center bg-[#F8FAFC] items-center h-screen">
            <div className="flex flex-col items-center mb-6">
                <img src={ProductLogo} alt="Smart Buy Center" className="w-24 h-24 rounded-full"/>
                <h3 className="text-xl font-semibold mt-2 text-[#1E3A8A]">Smart Buy Center</h3>
            </div>
            <div className=" w-[400px] bg-white shadow-softcard p-10 rounded-lg">
                <h2 className="font-bold text-3xl mb-4  text-center">Hello Again!</h2>
                <p className=" text-lg mb-10  text-center">Ready to Dive In</p>
                {error && <Snackbar open={Boolean(error)} anchorOrigin={{vertical:'top',horizontal:'center'}} onClose={()=>setError('')} autoHideDuration={6000} message={error}/>}
                <div className='w-full'>
                <TextField fullWidth label="Email address" variant="outlined" onChange={(e)=>setEmail(e.target.value)} sx={{marginTop:'10px',marginBottom:'10px',"& .MuiOutlinedInput-root":{borderRadius:'7px'}}} /><br/>
                </div>
                <div className='w-full mb-1'>
                <TextField fullWidth label="Password" variant="outlined" onChange={(e)=>setPassword(e.target.value)} sx={{marginTop:'10px',marginBottom:'15px',"& .MuiOutlinedInput-root":{borderRadius:'7px'}}}/><br/>
                </div>
                <Button fullWidth variant="contained" onClick={handleSubmit} sx={{marginBottom:"10px",bgcolor:'#1E3A8A',fontWeight:'bold',borderRadius:"7px",textTransform: "none",padding:'10px'}}>Sign in</Button>
                <p className='text-center'>New User?<Link to="Registration">Register</Link></p>
            </div>
        </div>
    );
}
export default Login;
import {useState,useRef,useEffect, use} from "react";
import Button from '@mui/material/Button';
import api from "../services/Api";
import ProductLogo from "../assets/Smart Buy Center.png";
import { Snackbar  } from "@mui/material";
import { useNavigate } from "react-router-dom";
import Backdrop from '@mui/material/Backdrop';
import CircularProgress from '@mui/material/CircularProgress';
function Otp(){
    const [otp,setOtp]=useState(Array(6).fill(''));
    const [seconds,setSeconds]=useState(30);
    const [error,setError]=useState("");
    const [loading,setLoading]=useState(false);
    const [submitted, setSubmitted] = useState(false);
    const navigate=useNavigate();
    const rs=useRef([]);
    useEffect(()=>{
        rs.current[0].focus();
        setError("OTP:777777")
        
    },[])
    useEffect(()=>{
        if(otp.every(d=>d!=="") && !submitted){
            setSubmitted(true)
            handleSubmit();}
    },[otp])
    useEffect(()=>{
        if(seconds<=0) return;
        const timer=setInterval(()=>{
            setSeconds(s=>s-1);
        },1000)
        return()=>clearInterval(timer);
    },[seconds])
    const handleChange=(e,index)=>{
        const value=e.target.value;
        const newOtp=[...otp];
        newOtp[index]=value;
        setOtp(newOtp);
        if(index<5 && value){
            rs.current[index+1].focus();
        }
    }
    const handleKey=(e,index)=>{
        if(e.key==='Backspace' && otp[index]==='' && index>0){
            rs.current[index-1].focus();
        }
    }
    const handlePasteddata=(e,index)=>{
        const pasted=e.clipboardData.getData("text").trim();
        const newOtp=[...otp];
        pasted.split('').forEach((digit,i) => {
            if(index+i<6){
                newOtp[index+i]=digit;
                rs.current[index+i].focus();
            }
        });
        setOtp(newOtp);
    }
    const handleSubmit=async()=>{
        if(otp.some((d)=>d==='')){
            setError("Please enter full otp");
            return;
        }
        setLoading(true);
        try{
            const res=await api.post("/otp",{otp:otp.join('')});
            setError(res.data.message);
            
            setTimeout(() => {
                navigate('/dash/dashboard');
                setLoading(false);
            }, 1500);
            
        }catch(err){
            console.log(err);
            setError("Invalid OTP");
            setLoading(false);
            setSubmitted(false)
        }
    };
    return(
        <div className="flex flex-col justify-center bg-[#F8FAFC] items-center h-screen">
            <div className="flex flex-col items-center mb-6">
                <img src={ProductLogo} alt="Smart Buy Center" className="w-24 h-24 rounded-full"/>
                <h3 className="text-xl font-semibold mt-2 text-[#1E3A8A]">Smart Buy Center</h3>
            </div>
            <div className=" w-[400px] bg-white shadow-softcard p-10 rounded-lg">
                <h2 className="font-bold text-3xl mb-6  text-center">Almost There!</h2>
                <p className=" text-lg mb-14  text-center">Please enter OTP</p>
                {error && <Snackbar open={Boolean(error)} anchorOrigin={{vertical:'top',horizontal:'center'}} onClose={()=>setError('')} autoHideDuration={3000} message={error}/>}
                <div className=" flex justify-center mt-6 mb-10">{otp.map((data,index)=>(
                    <input key={index} ref={(el)=>rs.current[index]=el} type="text" value={data} className="mr-2 w-[46px] text-[25px] h-[59px] border-2 rounded-md text-center bg-[#D9E1F7] text-[#1E3A8A] text-lg font-semibold" maxLength={1} onChange={(e)=>handleChange(e,index)} onKeyDown={(e)=>handleKey(e,index)} onPaste={(e)=>handlePasteddata(e,index)}/>
                ))}
                </div>
                <div className="text-sm text-gray-700 mb-8 mx-6 flex">Don't receive OTP? <p className="ml-1 text-red-700">Resend in {seconds} Seconds </p></div>
                <Button fullWidth variant="contained" onClick={handleSubmit} sx={{marginBottom:"10px",bgcolor:'#1E3A8A',fontWeight:'bold',borderRadius:"7px",textTransform: "none",padding:'10px'}}>Confirm</Button>
            </div>
            {loading && (
  <Backdrop 
    sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }} 
    open={loading}
  >
    <CircularProgress color="inherit" />
  </Backdrop>
)}

        </div>
    );
}
export default Otp;
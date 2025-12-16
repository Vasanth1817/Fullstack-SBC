import DarkModeIcon from "../assets/moon.svg";
import DarkModeIcon2 from "../assets/moon2.svg";
import ProfileIcon  from '../assets/Profile.svg';
import ProfileIcon2  from '../assets/Profile2.svg';
import DialogProfile from "../Components/DialogProfile";
import {useState,useEffect} from "react"
import { Switch} from "@mui/material";
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const Settings = () => {
  const [mode,setMode]=useState(()=>{
    return localStorage.getItem("darkmode")==="true";
  });
              
              useEffect(()=>{
                  document.documentElement.classList.toggle('dark',mode);
                  localStorage.setItem("darkmode",mode);
              },[mode]);
  return (
   <div className="w-full h-full p-5">
  <div className="flex items-center justify-between p-4 mb-4 cursor-pointer bg-white dark:bg-gray-800 shadow-md rounded-md border border-gray-200 dark:border-gray-700 hover:shadow-lg hover:scale-[1.01] transition-all"onClick={() => setMode(!mode)}>
    <div className="flex items-center gap-4">
      <img src={mode ? DarkModeIcon2 : DarkModeIcon} className="w-7 h-7"/>
      <p className="text-lg font-medium dark:text-white">Dark Mode</p>
    </div>
      <Switch checked={mode} onChange={() => setMode(!mode)}/>
  </div>

<div >
  <Accordion className="dark:bg-gray-800" sx={{py:0.75, bgcolor: "white", borderRadius: 2, border: "1px solid",  borderColor: "divider",  boxShadow: 1,transition: "all 0.3s ease", "&:hover": { boxShadow: 2,  transform: "scale(1.01)",
}, }} >
      <AccordionSummary
        expandIcon={<ExpandMoreIcon />}
        sx={{
      "& .MuiAccordionSummary-content": {
        display: "flex",
        alignItems: "center",
        justifyContent: "start",
        width: "100%",
        gap: 2, 
      },
    }}
      >
        <img 
          src={mode ? ProfileIcon2 : ProfileIcon} 
          alt="Profile Icon" 
          className="w-7 h-7 "
        />
        <Typography className="dark:text-white" sx={{ mt:1,fontSize:"1.125rem",fontWeight:'bold' }}>
          Profile
        </Typography>
      </AccordionSummary>

      <AccordionDetails className="flex flex-col gap-2">
        <p className="dark:text-gray-300">
          This is your profile details section. You can edit info here.
        </p>
        <DialogProfile mode={mode}/>
      </AccordionDetails>
    </Accordion>
</div>
  </div>
  );
}

export default Settings

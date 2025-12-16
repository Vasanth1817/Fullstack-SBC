import { Box, Divider, List, ListItemButton, ListItemIcon, ListItemText, Avatar,Switch} from "@mui/material";
import DashboardIcon from "../assets/dashboard.svg";
import DashboardIcon2 from "../assets/Dashboard2.svg";
import FolderIcon from "@mui/icons-material/Folder";
import SettingsIcon from "../assets/setting.svg";
import SettingsIcon2 from "../assets/setting2.svg";
import ProductLogo from "../assets/Smart Buy Center.png";
import { Link } from "react-router-dom";
function Sidebar(){
    return(
        <>
        <Box
      sx={{
        width: "240px",
        borderRight: "1px solid #e5e7eb",
        p: 1,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "white",
        filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.1))",
        borderRadius: "16px",
        borderColor: "#D1D5DB",
        borderStyle: "solid",
        borderWidth: "2px",
      }}
    >
      <Box sx={{ fontWeight: "700", fontSize: "22px", mb: 3, display: "flex", alignItems: "center", gap: 1,ml: 1,mt: 1 }}><Avatar src={ProductLogo} alt="Smart Buy Center" />SBC</Box>
      <Divider sx={{mb:2}} />
      <List sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
        {/* Dashboard */}
        <Link to="/dash">
        <ListItemButton sx={{ "&:hover": { backgroundColor: "#D9E1F7", borderRadius:'7px', color: "#1E3A8A","& .icon": { display: "none" }, "& .icon2": { display: "block" }}}} 
        >
          <ListItemIcon>
            <img src={DashboardIcon} alt="Dashboard" className="icon w-6 h-6" />
            <img src={DashboardIcon2} alt="Dashboard" className="icon2 w-6 h-6 hidden"/>
          </ListItemIcon>
          <ListItemText primary="Dashboard" />
        </ListItemButton>
          </Link>

        {/* Category */}
        <Link to="/dash/Category">
        <ListItemButton sx={{ "&:hover": { backgroundColor: "#D9E1F7", borderRadius:'7px' , color: "#1E3A8A","& .icon": { display: "none" }, "& .icon2": { display: "block" }}}} 
        >
          <ListItemIcon>
            <FolderIcon />
          </ListItemIcon>
          <ListItemText primary="Category" />
        </ListItemButton>
          </Link>

        
        {/* Settings */}
        <Link to="/dash/Settings">
        <ListItemButton sx={{ "&:hover": { backgroundColor: "#D9E1F7", borderRadius:'7px', color: "#1E3A8A","& .icon": { display: "none" }, "& .icon2": { display: "block" }}}}>
          <ListItemIcon>
            <img src={SettingsIcon} alt="Settings" className="icon w-6 h-6" />
            <img src={SettingsIcon2} alt="Settings" className="icon2 w-6 h-6 hidden" />
          </ListItemIcon>
          <ListItemText primary="Settings" />
        </ListItemButton>
        </Link>
      </List>

      {/* Blank space*/}
      <Box sx={{ flexGrow: 1 }}></Box>
    </Box>
        </>

    );
}
export default Sidebar;
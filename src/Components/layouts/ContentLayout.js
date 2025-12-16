import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "../Sidebar";
import { useEffect } from "react";
function ContentLayout(){
  const nav=useNavigate();
  useEffect(()=>{
        const token=localStorage.getItem("token");
        if(!token){
          nav("/");
        }
      },[])
            return(
                <section className="p-5 bg-[#F8FAFC] dark:text-white h-screen">
                <div className="flex">
                <div className="dark:text-black">
                  <Sidebar/>
                </div>
                <div className=" rounded-2xl w-[85%] h-[calc(100vh-2rem)] bg-white drop-shadow-xl ml-3 border border-[#D1D5DB]" >
                  <Outlet/>
                </div>
                </div>
                </section>
    );
}
export default ContentLayout;
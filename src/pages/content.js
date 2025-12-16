import React,{ useState , useEffect} from "react";
import TextField from "@mui/material/TextField";
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import Slide from '@mui/material/Slide';
import SearchIcon from "../assets/Search.svg"
import DialogAddproduct from "../Components/DialogAddproduct";
import Api from "../services/Api";
import AddIcon from '@mui/icons-material/Add';
import DialogEditProduct from "../Components/DialogEditProduct";
import DialogCreatecategory from "../Components/DialogCategory"
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import DialogDelete from "../Components/DialogDelete";
const Transitionp = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});




const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});


function Content(){
    const [total,setTotal]=useState(0);
    const [open, setOpen] = useState(false);
    const [data, setData] = useState([]);
    const [categories, setCategories] = useState([]);
    const [refresh, setRefresh] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState("");
    
    const [originalData, setOriginalData] = useState([]);
    const handleClickOpen = () => {
      setOpen(true);
    };
    const handleClose = () => {
      setOpen(false);
      setRefresh(t=>!t)
    };
    
    const [opendialog, setOpendialog] =useState(false);
    const [reference, setReference] = useState("");
    
      const handleProductOpen = () => {
        setOpendialog(true);
      };
    
      const handleProductClose = () => {
        setOpendialog(false);
        setRefresh(t=>!t)
      };

      const [openCategory, setOpenCategory] =useState(false);
    
      const handleCategoryOpen = () => {
        setOpenCategory(true);
      };
    
      const handleCategoryClose = () => {
        setOpenCategory(false);
        setRefresh(t=>!t)
      };

      const [openDelete, setOpenDelete] =useState(false);
    
      const handleDeleteOpen = () => {
        setOpenDelete(true);
      };
    
      const handleDeleteClose = () => {
        setOpenDelete(false);
        setRefresh(t=>!t)
      };


useEffect(() => {
  const fetchData = async () => {
    try {
      const response = await Api.get('/category/get');
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching data from API:', error);
    }
  };
  fetchData();
}, [refresh]);

useEffect(()=>{
  if(!selectedCategory){
  const fetchData=async()=>{
      try{
        const results=await Promise.all(
          categories.map(cat=>Api.get(`/product/category/${cat._id}`))
        );
        setData(results.flatMap(res=>res.data))
        setOriginalData(results.flatMap(res=>res.data))
        setTotal(results.flatMap(res=>res.data).length);
      }
      catch(err){
        console.log(err)
      }
    }
    fetchData();
  }
},[categories,selectedCategory])


useEffect(() => {
  const fetchData = async () => {
    if(!selectedCategory) return
    try {
      const response = await Api.get(`/product/category/${selectedCategory}`);
      setData(response.data);
      setOriginalData(response.data);
      setTotal(response.data.length);
    } catch (error) {
      console.error('Error fetching data from API:', error);
    }
  }
  fetchData();
}, [selectedCategory,refresh]);


const handleCategory=(categoryId)=>{
  setSelectedCategory(categoryId);
}



const handleSearch=(value)=>{
  if(!value) {
    setData([...originalData]);
    setTotal(originalData.length);
    return;
  }
  else{
  const filteredData=originalData.filter(d=>{
    return d.productName.toLowerCase().startsWith(value.toLowerCase());
  });
  setData([...filteredData]);
  setTotal(filteredData.length);
}
}


    return(
        <>
        
            <div className="flex items-center ">
                <TextField
                    variant="outlined"
                    placeholder="Search..."
                    size="small"
                    onChange={(e)=>handleSearch(e.target.value)}
                    sx={{ margin:2,width:'100%',minWidth:'200px',maxWidth:'300px',"& .MuiOutlinedInput-root":{borderRadius:'7px'},"& .MuiOutlinedInput-input::placeholder":{color:'black',opacity:1}}}
                    slotProps={{
                      input:{
                      startAdornment:(
                      <img src={SearchIcon} alt="Search" className="w-5 h-5 ml-1 mr-2"/>
                    ),},}}
                />
            <TextField variant="outlined" disabled size="small" placeholder={`Total: ${total}`} sx={{width:'100px',"& .MuiOutlinedInput-root":{borderRadius:'7px'},"& .MuiOutlinedInput-input.Mui-disabled::placeholder":{color:'black',opacity:1},"& .MuiOutlinedInput-input.Mui-disabled":{WebkitTextFillColor: 'black'}}}/>
            <div className="flex ml-auto lg:mr-5">
                 <FormControl
            variant="outlined"
            sx={{
              minWidth: 180,
              height: "45px",
              borderRadius: "0.375rem",
              backgroundColor: "white",
              marginLeft: 2,
              marginRight: 2,
            }}
          >
            <InputLabel>Select Category</InputLabel>
            <Select
            sx={{height:50}}
              size="small"
              label="Select Category"
              value={selectedCategory}
              onChange={(e) => handleCategory(e.target.value)}
            >
              <MenuItem value="">
                <em>Select Category</em>
              </MenuItem>
               {categories.map((category) => (
              <MenuItem key={category._id} value={category._id}>{category.name}</MenuItem>
              ))}
            </Select>
          </FormControl>
          <div title="Add Category" className="flex items-center justify-center rounded-lg md:px-2 dark:text-black w-[40px] h-[40px] text-[#1E3A8A] bg-[#BFDBFE]" onClick={handleCategoryOpen}>
           <AddIcon/>
           </div>
          <Button variant="contained" onClick={handleClickOpen} sx={{marginLeft:2,backgroundColor:'#1E3A8A',fontWeight:'bold',borderRadius:"7px",textTransform: "none",padding:'10px',height:'40px',transition: "transform 0.3s ease","&:hover":{transform: 'scale(1.05)'}}}>Add Product</Button>
            </div>
            </div>

            {/* Add Product Dialog */}
            <DialogAddproduct open={open} handleClose={handleClose} Transition={Transition} categories={categories}/>
            
            {/* Create Category Dialog */}
            <DialogCreatecategory openCategory={openCategory} handleCategoryClose={handleCategoryClose}/>

            {/* inside content */}
            <div className=" w-[98%] h-[85%] overflow-y-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 p-6 ">
                {data.map(( d,idx) => (
      <div key={idx} onClick={() => { setReference(d);}} className="bg-[#F8FAFC] dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl group transition-all duration-300 cursor-pointer overflow-hidden relative hover:scale-105">
        <div className=" w-full h-[175px] bg-gray-100 relative flex justify-center items-center">
        <img src={d.image} alt="Product" className="w-full h-full object-strech rounded-t-2xl " />
        </div>
        <div className="p-4">
          <h3 className=" font-bold text-sm truncate">{d.productName}</h3>
          <p className=" text-sm mt-1 text-gray-600 dark:text-gray-300">Price: ₹{d.price}</p>
          {/* <button className="mt-2 bg-blue-600 text-white px-3 py-1 rounded-lg text-xs hover:bg-blue-700 transition">Edit details</button> */}
          <button onClick={handleDeleteOpen} className="hidden group-hover:flex bg-red-600 text-white px-1 py-1 text-center rounded-full text-xs hover:bg-red-700 transition absolute top-1.5 left-[82%] "><DeleteIcon/></button>
          <button onClick={handleProductOpen} className="hidden group-hover:flex bg-blue-600 text-white px-1 py-1 text-center rounded-full text-xs hover:bg-blue-700 transition absolute top-1.5 left-[65%] font-bold"><EditIcon/></button>
      </div>
      </div>
    ))}
              </div>
            </div>

            <DialogDelete handleDeleteClose={handleDeleteClose} openDelete={openDelete} reference={reference}/>

            {/* Product Detail Dialog */}
            <DialogEditProduct handleProductClose={handleProductClose} opendialog={opendialog} Transitionp={Transitionp} reference={reference} categories={categories}  />
        
        </>
    );
}
export default Content;
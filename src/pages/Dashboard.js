import React,{ useState , useEffect, useRef} from "react";
import TextField from "@mui/material/TextField";
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import Slide from '@mui/material/Slide';
import SearchIcon from "../assets/Search.svg"
import FilterIcoon from "../assets/filter.svg";
import DialogAddproduct from "../Components/DialogAddproduct";
import Api from "../services/Api"
import Dialog from '@mui/material/Dialog';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import CloseIcon from '@mui/icons-material/Close';
const Transitionp = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});




const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});


function Dashboard(){
    const [total,setTotal]=useState(0);
    const [open, setOpen] = useState(false);
    const [data, setData] = useState([]);
    const [categories, setCategories] = useState([]);
    const [order, setOrder] = useState("asc");
    const [selectedCategory, setSelectedCategory] = useState("");
    const [refresh, setRefresh] = useState(false);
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

const handleFilter=()=>{
  if(order==="asc"){
    data.sort((a,b)=>a.price-b.price);
    setOrder("desc");
  } else {
    data.sort((a,b)=>b.price-a.price);
    setOrder("asc");
  }
  setData([...data]);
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
                    sx={{ margin:2,width:'100%',minWidth:'150px',maxWidth:'300px',"& .MuiOutlinedInput-root":{borderRadius:'7px'},"& .MuiOutlinedInput-input::placeholder":{color:'black',opacity:1}}}
                    slotProps={{
                      input:{
                      startAdornment:(
                      <img src={SearchIcon} alt="Search" className="w-5 h-5 ml-1 mr-2"/>
                    ),},}}
                />
            <TextField variant="outlined" disabled size="small" placeholder={`Total: ${total}`} sx={{width:'100px',"& .MuiOutlinedInput-root":{borderRadius:'7px'},"& .MuiOutlinedInput-input.Mui-disabled::placeholder":{color:'black',opacity:1},"& .MuiOutlinedInput-input.Mui-disabled":{WebkitTextFillColor: 'black'}}}/>
            <div className="flex ml-auto mr-5">
                 <FormControl
            variant="outlined"
            sx={{
              minWidth:180,
              height: "45px",
              borderRadius: "0.375rem",
              backgroundColor: "white",
              marginLeft: 2,
              marginRight: 2,
            }}
          >
            <InputLabel>Select Category</InputLabel>
            <Select
              sx={{ height: 50 }}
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
          <div className=" lg:px-2 flex items-center">
          <img src={FilterIcoon} onClick={handleFilter} title={order==="asc"?"Price: Low to High":"Price: High to Low"} alt="Filter" className="w-7 h-7"/>
          </div>
          <Button variant="contained" className="truncate" onClick={handleClickOpen} sx={{marginLeft:2,backgroundColor:'#1E3A8A',fontWeight:'bold',borderRadius:"7px",textTransform: "none",padding:'10px',height:'40px',transition: "transform 0.3s ease","&:hover":{transform: 'scale(1.05)'}}}>Add Product</Button>
            </div>
            </div>

            {/* Add Product Dialog */}
            <DialogAddproduct open={open} handleClose={handleClose} Transition={Transition} categories={categories}/>
            

            {/* inside content */}
            <div className=" w-[98%] h-[85%] overflow-y-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-5 gap-6 p-6 ">
                {data.map(( d,idx) => (
      <div key={idx} onClick={() => {handleProductOpen(); setReference(d);}} className="bg-[#F8FAFC] dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden  hover:scale-105">
        <div className=" w-full h-[170px] bg-gray-100 relative flex justify-center items-center">
        <img src={d.image} alt="Product" className="w-full h-full object-stretch rounded-t-2xl p-0" />
        </div>
        <div className="p-4">
          <h3 className=" font-bold text-sm truncate">{d.productName}</h3>
          <p className=" text-sm mt-1 text-gray-600 dark:text-gray-300">Price: ₹{d.price}</p>
          <button className="mt-2 bg-blue-600 text-white px-3 py-1 rounded-lg text-xs hover:bg-blue-700 transition truncate">View details</button>
      </div>
      </div>
    ))}
              </div>
            </div>

            {/* Product Detail Dialog */}
            <Dialog
        fullScreen
        open={opendialog}
        onClose={handleProductClose}
        slots={{
          transition: Transitionp,
        }}
      >
        <AppBar sx={{ position: 'relative' }}>
          <Toolbar>
            <IconButton
              edge="start"
              color="inherit"
              onClick={handleProductClose}
              aria-label="close"
            >
              <CloseIcon />
            </IconButton>
            <Typography sx={{ ml: 2, flex: 1 }} variant="h6" component="div">
              {categories.find(cat=>cat._id===reference.categoryId)?.name}
            </Typography>
            <Button disabled variant="contained" color="blue" onClick={handleProductClose}>
              Add to Cart
            </Button>
          </Toolbar>
        </AppBar>
        <div className='flex  h-full'>
            
          <div className='w-1/2 flex justify-center items-center'>
          <img className='h-[80%] ' src={reference.image} />
          </div>
          <div className='w-1/2 flex flex-col my-auto gap-4 p-8 '>
          <h1 className='font-bold text-[50px] '>{reference.productName}</h1>
          <h3 className='font-semibold text-[40px] text-green-600'>Price:₹{reference.price}</h3>
          <label>Description:</label><p className='font-medium '>{reference.description}</p>
          </div>
        </div>
      </Dialog>

        </>
    );
}
export default Dashboard;
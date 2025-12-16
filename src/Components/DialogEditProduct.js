import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import CloseIcon from '@mui/icons-material/Close';
import { Snackbar, TextField ,IconButton, InputAdornment  } from "@mui/material";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import Api from "../services/Api"
import {  useState } from "react";
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';

const DialogEditProduct = ({opendialog,handleProductClose,Transitionp,reference,categories}) => {
    const [name,setName]=useState("");
    const [price,setPrice]=useState("");
    const [description,setDescription]=useState("");
    const [image,setImage]=useState('');
    const [error,setError]=useState('');
    const [fileName, setFileName] = useState('');

    const [open, setOpen] =useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClickClose = () => {
    setOpen(false);
  };





    const handleClose=()=>{
        setName('');
        setPrice('');
        setDescription('');
        setImage('')
    }

    const handleImage=(e)=>{
        const file=e.target.files[0];
        setFileName(file.name)
        console.log(file.name);
        
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload=()=>{
            const base64String = reader.result;
            setImage(base64String);
        };
    }

    const handleUpdate=()=>{
        if(!name && !price && !description && !image){
            setError("Fill atleast one data");
            return
        }
            const fetchData = async () => {
                try {
                    const response = await Api.put(`/product/update/${reference._id}`,{ 
                        price: price||reference.price, description: description||reference.description, productName:name||reference.productName, image: image||reference.image, categoryId:reference.categoryId });
                    setError('Updated');
                    setTimeout(()=>{
                      setError('')
                      handleProductClose();
                    },1000)
                } catch (err) {
                    console.log(err);
                    setError("Not Updated")
                }}
            fetchData();
    }

    const handleDelete=async()=>{
        try {
            const res = await Api.delete(`/product/delete/${reference._id}`);
            setError('Deleted');
                    setTimeout(()=>{
                      setError('')
                      handleProductClose();
                    },2500)
        } catch (err) {
            console.error(err);
        }
    }



    return (
        <>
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
              onClick={()=>{handleProductClose();handleClose();}}
              aria-label="close"
            >
              <CloseIcon/>
            </IconButton>
            <Typography sx={{ ml: 2, flex: 1 }} variant="h6" component="div">
              {categories.find(cat=>cat._id===reference.categoryId)?.name}
            </Typography>
            <Button autoFocus color="inherit" onClick={handleClickOpen}>
              Delete Product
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
          <TextField  label="Product Name" onChange={(e)=>setName(e.target.value)}/>
          <TextField type="number" label="Product Price" onChange={(e)=>setPrice(e.target.value)}/>
          <TextField multiline rows={3} label="Product Description" onChange={(e)=>setDescription(e.target.value)}/>
          {/* <Button variant="outlined" component="label" sx={{ mt:2,mb:1}}>Upload Image
          <input type="file" hidden onChange={handleImage}/>
          </Button>
          {image && (<img src={image}  alt="Product"  style={{width:120,marginTop:10,borderRadius:6}} /> )} */}
          <TextField value={fileName} placeholder="Click to upload image" fullWidth margin="normal" variant="outlined"
  InputProps={{
    readOnly: true,
    endAdornment: (
      <InputAdornment position="end">
        <label htmlFor="upload-image">
          <input id="upload-image" type="file" hidden onChange={handleImage}/>
          <IconButton component="span">
            <UploadFileIcon />
          </IconButton>
        </label></InputAdornment>),}}/>
          <Button variant="contained" disabled={!name && !price && !description && !image} sx={{background:"#1E3A8A",color:"white",fontWeight:'bold',borderRadius:"7px",textTransform: "none"}} onClick={handleUpdate}>Update Details</Button>
          </div>
        </div>
        {error && <Snackbar open={Boolean(error)} anchorOrigin={{vertical:'top',horizontal:'center'}} onClose={()=>setError('')} autoHideDuration={5000} message={error}/>}
      </Dialog>

      {/* delete dialog */}
      <Dialog
        open={open}
        onClose={handleClickClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          Delete Product?
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            Are you sure you want to delete this product?  
             This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClickClose}>Cancel</Button>
          <Button onClick={()=>{handleClickClose();handleDelete()}} color="error" autoFocus>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
      </>
  )
}

export default DialogEditProduct

import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import { TextField, IconButton, InputAdornment } from "@mui/material";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import { useState } from "react";
import Api from "../services/Api"
import Snackbar  from "@mui/material/Snackbar";
function DialogAddproduct({ open, handleClose, Transition,categories }) {
        const [name,setName]=useState("");
        const [price,setPrice]=useState("");
        const [description,setDescription]=useState("");
        const [image,setImage]=useState("");
        const [error,setError]=useState('');
        const [selectedCategory, setSelectedCategory] = useState("");
        const [fileName, setFileName] = useState('');
            const handleCategory=(categoryId)=>{
          setSelectedCategory(categoryId);
        }

        const handleImage=(e)=>{
        const file=e.target.files[0];
        setFileName(file.name)
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload=()=>{
          const base64String = reader.result;
          setImage(base64String);
        };
       }
       const handleProductClose=()=>{
        setError("")
        setName("")
        setImage("")
        setPrice("")
        setDescription("")
        setSelectedCategory("")
        setFileName("");
        handleClose();
       }
    const handleAddproduct=()=>{
      if (!name||!price||!image||!description){
         setError("Fill all the data");
         return;
      }
      const fetchData = async () => {
    try {
      const response = await Api.post('/product/create',{ price: price, description:description, productName:name, image:image,categoryId:selectedCategory});
      setError('Product added successfully')
      setTimeout(()=>{
        handleProductClose();
      },1000)
    } catch (error) {
      console.error(error);
      setError("Error adding product");
    }
  }
  fetchData();
    }
  return (
      
    <Dialog
      open={open}
      slots={{
        transition: Transition,
      }}
      keepMounted
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>Add Product</DialogTitle>
      <DialogContent dividers>
        <TextField
          fullWidth
          label="Product Name"
          variant="outlined"
          value={name}
          onChange={(e)=>{setName(e.target.value)}}
          margin="normal"/>
          <div>
        {/* <Button variant="outlined" component="label" sx={{ mt:2,mb:1}} fullWidth>Upload Image
        <input type="file" hidden onChange={handleImage}/>
        </Button> */}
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
          </div>
        <TextField
          fullWidth
          label="Price"
          type="number"
          variant="outlined"
          value={price}
          onChange={(e)=>{setPrice(e.target.value)}}
          margin="normal"
        />
        <TextField
          fullWidth
          label="Description"
          variant="outlined"
          value={description}
          onChange={(e)=>{setDescription(e.target.value)}}
          margin="normal"
        />

        <FormControl fullWidth margin="normal">
                    <InputLabel>Select Category</InputLabel>
                    <Select
                      
                      label="Select Category"
                      value={selectedCategory}
                      onChange={(e) => handleCategory(e.target.value)}
                    >
                      <MenuItem value="">
                        <em>Select Category</em>
                      </MenuItem>
                       {categories?.map((category) => (
                      <MenuItem key={category._id} value={category._id}>{category.name}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                  {error && <Snackbar open={Boolean(error)} anchorOrigin={{vertical:'top',horizontal:'center'}} onClose={()=>setError('')} autoHideDuration={1500} message={error} />}
      </DialogContent>
      <DialogActions>
        <Button onClick={handleProductClose}>Cancel</Button>
        <Button variant="contained" onClick={handleAddproduct}>Add Product</Button>
      </DialogActions>
    </Dialog>
  );
}
export default DialogAddproduct;

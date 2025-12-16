import Api from '../services/Api';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField,Snackbar } from '@mui/material'
import { useState } from 'react'

const DialogCategory = ({openCategory,handleCategoryClose}) => {
    const [name,setName]=useState("");
    const [error,setError]=useState('');
    const handleSubmit=()=>{
        const fetchData = async (e) => {
            e.preventDefault();
    try {
      const response = await Api.post('/category/create-name', {name:name });
      setError("Category Created")
      setTimeout(()=>{
        handleCategoryClose();
      },1000)
    } catch (error) {
      console.error(error);
      setError("Error");
    }
  }
  fetchData();
    }

  return (
    <Dialog open={openCategory} onClose={handleCategoryClose} fullWidth maxWidth="xs">
        <DialogTitle >Create Category</DialogTitle>
        <DialogContent dividers>
            <form onSubmit={handleSubmit}>
                <TextField fullWidth label="Category Name" margin='normal' onChange={(e)=>{setName(e.target.value)}} required/>
        <DialogActions>
            <Button onClick={handleCategoryClose}>Cancel</Button>
            <Button variant='contained' type='submit'>Create</Button>
        </DialogActions>    
            </form>
        </DialogContent>
        {error && <Snackbar open={Boolean(error)} anchorOrigin={{vertical:'top',horizontal:'center'}} onClose={()=>setError('')} autoHideDuration={5000} message={error}/>}
    </Dialog>
  )
}

export default DialogCategory

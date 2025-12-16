import Api from "../services/Api";
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import {Snackbar,Button,Dialog}  from "@mui/material";
import { useState } from "react";
function DialogDelete({handleDeleteClose,openDelete,reference}){
    const [error,setError]=useState("");
    const handleDelete=async()=>{
        try {
            const res = await Api.delete(`/product/delete/${reference._id}`);
            setError('Deleted');
                    setTimeout(()=>{
                      setError('')
                      handleDeleteClose();
                    },1200)
        } catch (err) {
            console.error(err);
        }
    }
  return (
    <div>
      <Dialog
        open={openDelete}
        onClose={handleDeleteClose}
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
          <Button onClick={handleDeleteClose}>Cancel</Button>
          <Button onClick={()=>{handleDelete()}} color="error" autoFocus>
            Delete
          </Button>
        </DialogActions>
    </Dialog>
        {error && <Snackbar open={Boolean(error)} anchorOrigin={{vertical:'top',horizontal:'center'}} onClose={()=>setError('')} autoHideDuration={5000} message={error}/>}
    </div>
  )
}

export default DialogDelete

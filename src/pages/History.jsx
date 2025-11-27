import { Box, Paper } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { MdDelete } from "react-icons/md";
import { getHistoryAPI, removeHistoryAPI } from '../services/allAPI';


function History() {

//get history items
const [allHistory,setAllHistory] = useState([])
  useEffect(()=>{
    getHistoryDetails()
  },[])

  const getHistoryDetails = async ()=>{
    try{
      const result = await getHistoryAPI()
    console.log(result)
    if(result.status==200){
      setAllHistory(result.data)
    }
    }catch(err){
      console.log(err)
    }
  }

  //delete history item
  const deleteHistory = async(id)=>{
    try{
      await removeHistoryAPI(id)
      getHistoryDetails()
    }catch(err){
      console.log(err)
    }
  }

  return (
    <div>
      <h1 className='text-center my-5'>Download Resume History</h1>
      <Link to={'/resume'} className='float-end me-2' style={{marginTop:'-80px'}}>Back</Link>
      <Box component="section" className='container-fluid'>
        <div className="row">
        {
          allHistory.length>0 ?
          allHistory.map(item=>(
            <div key={item?.id} className="col-md-4">
              <Paper elevation={3} sx={{my:5,p:5,textAlign:'center'}}>
                  <div className="d-flex justify-content-between align-items-center">
                    <h6>Review At: {item?.timeStamp}</h6>
                    <button className='btn text-danger fs-4' onClick={() => deleteHistory(item?.id)}><MdDelete /></button>
                  </div>
                  <div className='border rounded p-3'>
                    <img width={'200px'} height={'200px'} src={item?.reusmeImg} alt="resume" />
                  </div>
              </Paper>
          </div>
          )):
          <p>No history found.</p>
        }
        </div>
      </Box>
    </div>
  )
}

export default History
import React, { useEffect, useState } from 'react'
import Preview from '../components/Preview'
import { Link, useParams } from 'react-router-dom'
import { addHistoryAPI, getResumeAPI } from '../services/allAPI'
import { FaFileDownload } from "react-icons/fa";
import { FaHistory } from "react-icons/fa";
import { FaBackward } from "react-icons/fa6";
import Edit from '../components/Edit';
import { jsPDF } from "jspdf";
import html2canvas from 'html2canvas';


function ViewResume() {

  const {id}=useParams()
  console.log(id)

  const [resume,setResume] = useState({})
  useEffect(()=>{
    getResumeDetails()
  },[])

  const getResumeDetails = async ()=>{
    const result = await getResumeAPI(id)
    console.log(result)
    if(result.status==200){
      setResume(result.data)
    }
  }

  const handleDownloadResume = async()=>{
    //create pdf document
    const doc = new jsPDF();
    const preview = document.getElementById('preview')
    //scrshot of preview - html2canvas
    const canvas = await html2canvas(preview,{scale:2})
    //convert canvas to image
    const reusmeImg = canvas.toDataURL('image/png')
    //add scnshot to pdf
    const pageWidth = doc.internal.pageSize.getWidth()
    const imgWidth = pageWidth-20
    const imgHeight = canvas.height*imgWidth/canvas.width
    doc.addImage(reusmeImg,'PNG',0,0,imgWidth,imgHeight)
    //download pdf
    doc.save('resume.pdf')
    //local time data
    const localTimeData = new Date()
    const timeStamp = `${localTimeData.toLocaleDateString()},${localTimeData.toLocaleTimeString()}`
    console.log(timeStamp)
    try{
      await addHistoryAPI({timeStamp,reusmeImg})
    }catch(err){
      console.log(err)
    }
  }

  return (
    <>
        <div className='container my-5'>
            <div className='row'>
                <div className='col-md-2'></div>
                <div className='col-md-6 col-12'>
                  <div className='d-flex justify-content-center align-items-center mt-5'>
                      <button onClick={handleDownloadResume} className='btn fs-4 text-primary'><FaFileDownload /></button>
                      <Edit resumeDetails={resume} setResumeDetails={setResume}/>
                      <Link to={'/history'} className='btn fs-4 text-primary'><FaHistory /></Link>
                      <Link to={'/resume'} className='btn fs-4 text-success'><FaBackward /></Link>
                  </div>
                    <div id='preview'><Preview resumeDetails={resume}/></div>
                </div>
                <div className='col-md-2'></div>
            </div>
        </div>
    </>
  )
}

export default ViewResume
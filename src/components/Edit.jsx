import React, { useState,useRef } from 'react'
import { FaFilePen } from "react-icons/fa6";
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import TextField from '@mui/material/TextField';
import { FaXmark } from "react-icons/fa6";
import { updateResumeAPI } from '../services/allAPI';


const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 800,
  maxHeight:'80vh',
  overflowY:'auto',
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

function Edit({resumeDetails,setResumeDetails}) {

    const [open,setOpen] = useState(false)
    const skillRef = useRef()

    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    //skill
  const addSkill = (skill)=>{
    if(resumeDetails.userSkills.includes(skill)){
      alert("The given skill already added, Please add another...!!!")
    }else{
      setResumeDetails({...resumeDetails,userSkills:[...resumeDetails.userSkills,skill]})
      //to clear add skill text box
      skillRef.current.value=""
    }
  }

  //remove skill
  const removeSkill = (skill)=>{
    setResumeDetails({...resumeDetails,userSkills:resumeDetails.userSkills.filter(item=>item!=skill)})
  }


  //for handle resume update
  const handleResumeUpdate = async()=>{
    const {id,username,jobTitle,loaction}=resumeDetails
    if(!username && !jobTitle && !loaction){
      alert("Please fill the form completely")
    }else{
      //api calling
      console.log("Api call")
      try{
        const result=await updateResumeAPI(id,resumeDetails)
        console.log(result);
        if(result.status==200){
          alert("Resume Updated Successfully")
          handleClose()
        }
      }catch(err){
        console.log(err)
      }
    }
  }

  return (
    <div>
        <button onClick={handleOpen} className='btn fs-3 text-warning'><FaFilePen /></button>
        <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Edit Resume Details
          </Typography>
          <Box id="modal-modal-description" sx={{ mt: 2 }}>
            {/* personal data */}
            <div>
                        <h3>Personal Details</h3>
                        <div className="row p-3">
                          <TextField value={resumeDetails.username} onChange={e=>setResumeDetails({...resumeDetails,username:e.target.value})} id="standard-basic-name" label="Full Name" variant="standard" />
                          <TextField value={resumeDetails.jobTitle} onChange={e=>setResumeDetails({...resumeDetails,jobTitle:e.target.value})} id="standard-basic-job" label="Job Title" variant="standard" />
                          <TextField value={resumeDetails.loaction} onChange={e=>setResumeDetails({...resumeDetails,loaction:e.target.value})} id="standard-basic-location" label="Location" variant="standard" />
                        </div>
            </div>
            {/* contact details */}
            <div>
                        <h3>Contact Details</h3>
                        <div className="row p-3">
                          <TextField value={resumeDetails.email} onChange={e=>setResumeDetails({...resumeDetails,email:e.target.value})} id="standard-basic-email" label="Email" variant="standard" />
                          <TextField value={resumeDetails.mobile} onChange={e=>setResumeDetails({...resumeDetails,mobile:e.target.value})} id="standard-basic-phone" label="Mobile Number" variant="standard" />
                          <TextField value={resumeDetails.github} onChange={e=>setResumeDetails({...resumeDetails,github:e.target.value})} id="standard-basic-github" label="Github Profile Link" variant="standard" />
                          <TextField value={resumeDetails.linkedin} onChange={e=>setResumeDetails({...resumeDetails,linkedin:e.target.value})} id="standard-basic-linkedin" label="Linkedin Profile Link" variant="standard" />
                          <TextField value={resumeDetails.portfolio} onChange={e=>setResumeDetails({...resumeDetails,portfolio:e.target.value})} id="standard-basic-portfolio" label="Portfolio Link" variant="standard" />
                        </div>
            </div>
            {/* education details */}
            <div>
                        <h3>Education Details</h3>
                        <div className="row p-3">
                          <TextField value={resumeDetails.course} onChange={e=>setResumeDetails({...resumeDetails,course:e.target.value})} id="standard-basic-course" label="Course Name" variant="standard" />
                          <TextField value={resumeDetails.college} onChange={e=>setResumeDetails({...resumeDetails,college:e.target.value})} id="standard-basic-college" label="College Name" variant="standard" />
                          <TextField value={resumeDetails.university} onChange={e=>setResumeDetails({...resumeDetails,university:e.target.value})} id="standard-basic-university" label="University" variant="standard" />
                          <TextField value={resumeDetails.passoutYear} onChange={e=>setResumeDetails({...resumeDetails,passoutYear:e.target.value})} id="standard-basic-passout" label="Year of Passout" variant="standard" />
                         </div>
            </div>
            {/* professional details */}
            <div>
                        <h3>Professional Details</h3>
                        <div className="row p-3">
                          <TextField value={resumeDetails.jobType} onChange={e=>setResumeDetails({...resumeDetails,jobType:e.target.value})} id="standard-basic-job" label="Job or Internship" variant="standard" />
                          <TextField value={resumeDetails.company} onChange={e=>setResumeDetails({...resumeDetails,company:e.target.value})} id="standard-basic-company" label="Company Name" variant="standard" />
                          <TextField value={resumeDetails.cLocation} onChange={e=>setResumeDetails({...resumeDetails,cLocation:e.target.value})} id="standard-basic-company-location" label="Company Location" variant="standard" />
                          <TextField value={resumeDetails.duration} onChange={e=>setResumeDetails({...resumeDetails,duration:e.target.value})} id="standard-basic-duration" label="Duration" variant="standard" />
                         </div>
            </div>
            {/* skills */}
            <div>
            <h3>Skills</h3>
            <div className='d-flex align-items-center jusity-content-between p-3 w-100'>
                <input ref={skillRef} type="text" className="form-control" placeholder='Add Skill'/>
                <Button onClick={()=>addSkill(skillRef.current.value)} variant='text'>Add</Button>
            </div>
            <h5>Added Skills:</h5>
            <div className='d-flex flex-wrap justify-content-between my-3'>
              {
                resumeDetails.userSkills?.length>0?
                resumeDetails.userSkills?.map((skill,index)=>(
                  <Button key={index} variant="contained" className='m-2'>{skill}<FaXmark className='ms-2 cursor-pointer' onClick={()=>removeSkill(skill)} /></Button>
                ))
              :
              <p>No skills are added yet....</p>
              }
            </div>
          </div>
            {/* summary */}
            <div>
                        <h3>Summary</h3>
                        <div className="p-3 row">
                          <TextField onChange={e=>setResumeDetails({...resumeDetails,summary:e.target.value})} id="standard-basic" label="Write a short summary of your self" variant="standard" multiline rows={4} defaultValue={'Highly skilled and results-driven MERN Stack Developer with hands-on experience in building responsive, scalable, and high-performance web applications using MongoDB, Express.js, React.js, and Node.js. Proficient in developing RESTful APIs, managing databases, and implementing dynamic front-end interfaces that enhance user experience. Adept at writing clean, maintainable code, integrating third-party services, and collaborating in agile development environments. Passionate about learning new technologies and delivering innovative web solutions that meet business objectives.'}/>
                        </div>
            </div>
            {/* button for update */}
            <button onClick={handleResumeUpdate} className='btn btn-warning text-light'>Update</button>
          </Box>
        </Box>
      </Modal>
    </div>
  )
}

export default Edit
import commonAPI from "./commonAPI"
import serverURL from "./ServerURL"


//resume add api -  called by UserInputs, when finish button clicked
export const addResumeAPI = async (resume)=>{
    return await commonAPI(`${serverURL}/resumes`,"POST",resume)
}

//get resume api -called from Viewresume
export const getResumeAPI = async (id)=>{
    return await commonAPI(`${serverURL}/resumes/${id}`,"GET",{})
}


//update resume api
export const updateResumeAPI = async (id,resume)=>{
    return await commonAPI(`${serverURL}/resumes/${id}`,"PUT",resume)
}

//add history api
export const addHistoryAPI = async (history)=>{
    return await commonAPI(`${serverURL}/history`,"POST",history)
}

//get history api - called from History componet , when page load(), inside useeffect hook
export const getHistoryAPI = async ()=>{
    return await commonAPI(`${serverURL}/history`,"GET",{})
}

//remove history api
export const removeHistoryAPI = async (id)=>{
    return await commonAPI(`${serverURL}/history/${id}`, "DELETE", {})
}
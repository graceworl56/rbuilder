import axios from "axios"

const commonAPI = async(url,httpMethod,reqBody)=>{
    const requestConfig = {
        url:url,    //just url is ok because left and right is same
        method:httpMethod,
        data:reqBody
    }

    //api calling
    return await axios(requestConfig).then(res=>res).catch(err=>err)
}

export default commonAPI
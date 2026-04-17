

import axios from "axios";
import { jwtDecode } from "jwt-decode"
import dayjs from "dayjs"


const access_token = localStorage.getItem("access") ? localStorage.getItem("access") : "";
const refresh_token = localStorage.getItem("refresh") ? localStorage.getItem("refresh") : "";

const baseURL = import.meta.env.VITE_BACKEND_API_URL;


const axiosInstance = axios.create({
    baseURL : baseURL,
    'Content-Type' : "application/json",
    headers : { 
        'Authorization' : localStorage.getItem("access") ? `Bearer ${access_token}` : null,
        "ngrok-skip-browser-warning": 1,
    }
})

axiosInstance.interceptors.request.use( async req => {
    if (access_token) {
        // adding the access token in request 
        console.log("in-access token")
        req.headers.Authorization = `Bearer ${access_token}` 
        const user = jwtDecode(access_token);
        // checking if the access token is expired or not
        const isExpired = dayjs.unix(user.exp).diff(dayjs()) < 1;
        if (!isExpired) {
            console.log("not expired")
            return req
        } else {

            try {
                // getting access token in case of expire 
            console.log("getting refresh")
            const res = await axios.post(`${baseURL}auth/token/refresh/`, { refresh : refresh_token});
            console.log("refesh respnse", res);
            console.log("refresh done")
            const response = res?.data
            if (res.status === 200){
                console.log("refresh ok")
                localStorage.setItem("access", response?.access);
                localStorage.setItem("refresh", response?.refresh);
                req.headers.Authorization = `Bearer ${response?.access}`
                return req
            }     
            } catch(error) {
                console.log("error", error.response.data);
                localStorage.removeItem("access");
                localStorage.removeItem("refresh");
                window.location.href="/"
            }
            
        }

        
    }
    return req;
})

export default  axiosInstance
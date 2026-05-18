import axios from "axios";


const axiosInstance = axios.create({

    timeout:10000,
    headers:{
        'Content-Type' :'application/json',
        'Accept' : 'application/json',
    },
});

axiosInstance.interceptors.request.use(
    (config)=>{
        const token = localStorage.getItem('token');

        if(token){
            config.headers.Authorization =  `Bearer ${token}`;
        }

        return config;
    },
    (error) =>{
        console.error('Request Error:' , error);
        return Promise.reject(error);
    }
)
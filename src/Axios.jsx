import React, { useEffect } from 'react'
import axios from "axios"

const Axios = () => {
    const user = {
        username: "emilys",
        password: "emilyspass"
    }

//     useEffect(() =>{
//         const fetchData = async () => {
//             try{
//                 const data = await axios.post("https://dummyjson.com/auth/login",user);
//                 console.log(data);
//             } catch (error) {
//                 console.log(error);
//             }
//         };
//         fetchData()
//     },[])

    const login={
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body:JSON.stringify(user)
    }
    useEffect(() =>{
        const fetchData = async () => {
            try{
                const response = await fetch("https://dummyjson.com/auth/login",login);
                let data=null
                if(response.ok){
                    data = await response.json()
                } 
                console.log(data);
            } catch (error) {
                console.log(error);
            }
        };
        fetchData()
    },[])


  return (
    <div>Axios</div>
  )
}

export default Axios
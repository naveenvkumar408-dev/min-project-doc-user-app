import { createContext, useEffect, useState } from "react";
import axios from 'axios'
import {toast} from 'react-toastify'

export const AppContext = createContext()

const AppContextProvider = (props) =>{

    const currencySymbol = '₹'
    const backendUrl = import.meta.env.VITE_BACKEND_URL

    const [doctors,setDoctors] = useState([]) //when we recive the doctor data stored in this array
    // when user click logout in localstorage stored token is delete then will be that account is loged out
    const [token,setToken] = useState(localStorage.getItem('token') ? localStorage.getItem('token') : false)
    const [userData, setUserData] = useState(false)

    const getDoctorsData = async () =>{

        try {
            
            const {data} = await axios.get(backendUrl + '/api/doctor/list') // backend data is stored data variable
            if (data.success) { // if the data is success set the doctors data as backend we get
                setDoctors(data.doctors) 
            } else {
                toast.error(data.message) // if any error show error
            }

        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }

    }

    const loadUserProfileData = async () =>{

        try {
            
            const {data} = await axios.get(backendUrl + '/api/user/get-profile',{headers:{token}}) // backend data is stored data variabl
            if (data.success) { // if the data is success set the user data as backend we get
                setUserData(data.userData)
            } else {
                toast.error(data.message)// if any error show error
            }

        } catch (error) {
           console.log(error)
           toast.error(error.message) 
        }

    }

     const value ={
        doctors,getDoctorsData,
        currencySymbol,
        token,setToken,
        backendUrl,
        userData,setUserData,
        loadUserProfileData,
    }


    useEffect(()=>{
        getDoctorsData()
    },[])

    useEffect(()=>{
        if (token) {
            loadUserProfileData()
        } else {
            setUserData(false)
        }
    },[token])

    return(
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}

export default AppContextProvider